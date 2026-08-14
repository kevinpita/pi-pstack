import {
	existsSync,
	mkdirSync,
	readFileSync,
	renameSync,
	writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import {
	CONFIG_DIR_NAME,
	getAgentDir,
	type ExtensionAPI,
	type ExtensionContext,
} from "@earendil-works/pi-coding-agent";
import {
	INHERIT_PARENT,
	STATE_ENTRY_TYPE,
	buildPstackPrompt,
	isSetupProviderAuth,
	mergeConfig,
	readyModelRefs,
	restoreActiveState,
	splitThinkingSuffix,
	supportedThinkingLevels,
	withThinkingLevel,
	type ModelIdentity,
	type PstackConfig,
	type PstackConfigInput,
	type SessionStateEntry,
	type ThinkingLevel,
} from "./lib.js";

function readConfig(path: string): PstackConfigInput | undefined {
	if (!existsSync(path)) return undefined;
	try {
		return JSON.parse(readFileSync(path, "utf8")) as PstackConfigInput;
	} catch (error) {
		process.stderr.write(
			`pi-pstack could not read ${path}: ${String(error)}\n`,
		);
		return undefined;
	}
}

function loadConfig(ctx: ExtensionContext): PstackConfig {
	const globalConfig = readConfig(join(getAgentDir(), "pstack.json"));
	const projectConfig = ctx.isProjectTrusted()
		? readConfig(join(ctx.cwd, CONFIG_DIR_NAME, "pstack.json"))
		: undefined;
	return mergeConfig(globalConfig, projectConfig);
}

function writeConfig(path: string, config: PstackConfig): void {
	mkdirSync(dirname(path), { recursive: true });
	const temporaryPath = `${path}.tmp`;
	writeFileSync(temporaryPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
	renameSync(temporaryPath, path);
}

function availableModels(ctx: ExtensionContext): ModelIdentity[] {
	const available = ctx.modelRegistry.getAvailable();
	const providers = [...new Set(available.map((model) => model.provider))];
	const loggedInProviders = new Set(
		providers.filter((provider) =>
			isSetupProviderAuth(ctx.modelRegistry.getProviderAuthStatus(provider)),
		),
	);
	const loggedIn = available.filter((model) =>
		loggedInProviders.has(model.provider),
	);
	const scoped = ctx.scopedModels.map((entry) => entry.model);
	const ready = new Set(readyModelRefs(loggedIn, scoped));
	return loggedIn.filter((model) => ready.has(`${model.provider}/${model.id}`));
}

function readyProviderSummary(
	ctx: ExtensionContext,
	modelRefs: string[],
): string {
	const providers = [
		...new Set(modelRefs.map((model) => model.slice(0, model.indexOf("/")))),
	];
	return providers
		.map((provider) => {
			const displayName = ctx.modelRegistry.getProviderDisplayName(provider);
			const status = ctx.modelRegistry.getProviderAuthStatus(provider);
			const source = status.label ?? status.source ?? "ready";
			return displayName === provider
				? `${provider} (${source})`
				: `${displayName} [${provider}, ${source}]`;
		})
		.join(", ");
}

async function chooseModel(
	ctx: ExtensionContext,
	title: string,
	choices: string[],
	current: string,
): Promise<string | undefined> {
	const values = [
		INHERIT_PARENT,
		...choices.filter((choice) => choice !== INHERIT_PARENT),
	];
	const labels = values.map((value) =>
		value === current ? `${value} (current)` : value,
	);
	const selected = await ctx.ui.select(title, labels);
	if (!selected) return undefined;
	return selected.replace(/ \(current\)$/, "");
}

async function chooseRoleModel(
	ctx: ExtensionContext,
	title: string,
	models: ModelIdentity[],
	current: string,
): Promise<string | undefined> {
	const refs = models.map((model) => `${model.provider}/${model.id}`);
	const currentSelection = splitThinkingSuffix(current);
	const selectedModel = await chooseModel(
		ctx,
		`${title} model (logged-in providers only)`,
		refs,
		currentSelection.modelRef,
	);
	if (!selectedModel || selectedModel === INHERIT_PARENT) return selectedModel;

	const model = models.find(
		(candidate) => `${candidate.provider}/${candidate.id}` === selectedModel,
	);
	const levels = supportedThinkingLevels(model);
	if (levels.length === 0) {
		ctx.ui.notify(
			`${selectedModel} does not expose a supported thinking level`,
			"warning",
		);
		return selectedModel;
	}
	if (levels.length === 1) return withThinkingLevel(selectedModel, levels[0]);

	const sessionLevel = levels.find(
		(level) => level === (ctx.thinkingLevel as ThinkingLevel),
	);
	const currentLevel =
		currentSelection.modelRef === selectedModel &&
		currentSelection.thinkingLevel &&
		levels.includes(currentSelection.thinkingLevel)
			? currentSelection.thinkingLevel
			: undefined;
	const preferred =
		currentLevel ??
		sessionLevel ??
		(levels.includes("high") ? "high" : levels.at(-1));
	const preferredNote = currentLevel
		? "current role"
		: sessionLevel
			? "current Pi"
			: "recommended";
	const ordered = preferred
		? [preferred, ...levels.filter((level) => level !== preferred)]
		: levels;
	const labels = ordered.map((level) =>
		level === preferred ? `${level} (${preferredNote})` : level,
	);
	const selected = await ctx.ui.select(
		`${title} thinking level (${selectedModel})`,
		labels,
	);
	if (!selected) return undefined;
	return withThinkingLevel(
		selectedModel,
		selected.replace(
			/ \((?:current role|current Pi|recommended)\)$/,
			"",
		) as ThinkingLevel,
	);
}

async function setupConfig(
	ctx: ExtensionContext,
	current: PstackConfig,
): Promise<PstackConfig | undefined> {
	if (!ctx.hasUI) {
		ctx.ui.notify(
			`Edit ${join(getAgentDir(), "pstack.json")} in interactive mode`,
			"warning",
		);
		return undefined;
	}

	const models = availableModels(ctx);
	const modelRefs = models.map((model) => `${model.provider}/${model.id}`);
	if (models.length === 0) {
		const scope =
			ctx.scopedModels.length > 0 ? " in the current model scope" : "";
		ctx.ui.notify(
			`No logged-in provider models${scope}. Environment-only providers are hidden. Run /login or update /scoped-models, then retry.`,
			"warning",
		);
		return undefined;
	}
	ctx.ui.notify(
		`Logged-in providers: ${readyProviderSummary(ctx, modelRefs)}`,
		"info",
	);

	const analysis = await chooseRoleModel(
		ctx,
		"Analysis",
		models,
		current.models.analysis,
	);
	if (!analysis) return undefined;
	const implementation = await chooseRoleModel(
		ctx,
		"Implementation",
		models,
		current.models.implementation,
	);
	if (!implementation) return undefined;
	const primaryReview = await chooseRoleModel(
		ctx,
		"Primary review",
		models,
		current.models.review[0] ?? INHERIT_PARENT,
	);
	if (!primaryReview) return undefined;

	const review = [primaryReview];
	if (await ctx.ui.confirm("Review panel", "Add a second review model?")) {
		const second = await chooseRoleModel(
			ctx,
			"Second review",
			models,
			INHERIT_PARENT,
		);
		if (second && !review.includes(second)) review.push(second);
	}
	const defaultOn = await ctx.ui.confirm(
		"Default mode",
		"Enable pstack automatically in new sessions?",
	);
	const config = { defaultOn, models: { analysis, implementation, review } };
	const path = join(getAgentDir(), "pstack.json");
	writeConfig(path, config);
	ctx.ui.notify(`Wrote ${path}`, "info");
	return config;
}

class PstackModeState {
	private active = false;
	private config = mergeConfig();

	constructor(private readonly pi: ExtensionAPI) {}

	enable(args: string, ctx: ExtensionContext): void {
		this.setActive(true, ctx);
		const task = args.trim();
		if (!task) {
			ctx.ui.notify("pstack mode is active for this session", "info");
			return;
		}
		if (ctx.isIdle()) {
			this.pi.sendUserMessage(task);
		} else {
			this.pi.sendUserMessage(task, { deliverAs: "steer" });
		}
	}

	disable(ctx: ExtensionContext): void {
		this.setActive(false, ctx);
		ctx.ui.notify("pstack mode is off", "info");
	}

	showStatus(ctx: ExtensionContext): void {
		const state = this.active ? "active" : "off";
		const models = this.config.models;
		ctx.ui.notify(
			`pstack ${state}; analysis=${models.analysis}; implementation=${models.implementation}; review=${models.review.join(",")}`,
			"info",
		);
	}

	async setup(ctx: ExtensionContext): Promise<void> {
		const next = await setupConfig(ctx, this.config);
		if (next) this.config = next;
	}

	startSession(ctx: ExtensionContext): void {
		this.config = loadConfig(ctx);
		this.restoreBranch(ctx);
	}

	restoreBranch(ctx: ExtensionContext): void {
		const fallback =
			this.pi.getFlag("pstack") === true || this.config.defaultOn;
		this.active = restoreActiveState(
			ctx.sessionManager.getBranch() as SessionStateEntry[],
			fallback,
		);
		this.updateStatus(ctx);
	}

	addPrompt(systemPrompt: string): { systemPrompt: string } | undefined {
		if (!this.active) return undefined;
		return {
			systemPrompt: `${systemPrompt}\n\n${buildPstackPrompt(this.config)}`,
		};
	}

	private setActive(next: boolean, ctx: ExtensionContext): void {
		this.active = next;
		this.pi.appendEntry(STATE_ENTRY_TYPE, { active: this.active });
		this.updateStatus(ctx);
	}

	private updateStatus(ctx: ExtensionContext): void {
		const status = this.active
			? ctx.ui.theme.fg("accent", "pstack")
			: undefined;
		ctx.ui.setStatus("pi-pstack", status);
	}
}

export default function pstackExtension(pi: ExtensionAPI) {
	const state = new PstackModeState(pi);

	pi.registerFlag("pstack", {
		description: "Enable pstack mode for this Pi session",
		type: "boolean",
		default: false,
	});
	pi.registerCommand("pstack", {
		description: "Enable sticky pstack mode, optionally with a task",
		handler: async (args, ctx) => state.enable(args, ctx),
	});
	pi.registerCommand("pstack-mode", {
		description: "Alias for /pstack",
		handler: async (args, ctx) => state.enable(args, ctx),
	});
	pi.registerCommand("pstack-off", {
		description: "Disable pstack mode for this session",
		handler: async (_args, ctx) => state.disable(ctx),
	});
	pi.registerCommand("pstack-status", {
		description: "Show pstack state and model roles",
		handler: async (_args, ctx) => state.showStatus(ctx),
	});
	pi.registerCommand("pstack-setup", {
		description: "Configure pstack model roles and the default mode",
		handler: async (_args, ctx) => state.setup(ctx),
	});
	pi.on("session_start", (_event, ctx) => state.startSession(ctx));
	pi.on("session_tree", (_event, ctx) => state.restoreBranch(ctx));
	pi.on("before_agent_start", (event) => state.addPrompt(event.systemPrompt));
}
