import assert from "node:assert/strict";
import test from "node:test";
import type {
	ExtensionAPI,
	ExtensionContext,
} from "@earendil-works/pi-coding-agent";
import pstackExtension from "../extensions/index.js";
import {
	INHERIT_PARENT,
	STATE_ENTRY_TYPE,
	type ModelIdentity,
	type SessionStateEntry,
} from "../extensions/lib.js";

type Handler = (...args: any[]) => any;

interface HarnessOptions {
	flag?: boolean;
	idle?: boolean;
	branch?: SessionStateEntry[];
	availableModels?: ModelIdentity[];
	scopedModels?: ModelIdentity[];
	authStatuses?: Record<
		string,
		{ configured: boolean; source?: string; label?: string }
	>;
	thinkingLevel?:
		| "off"
		| "minimal"
		| "low"
		| "medium"
		| "high"
		| "xhigh"
		| "max";
	selectionResponses?: Array<string | undefined>;
}

function createHarness(options: HarnessOptions = {}) {
	const commands = new Map<string, Handler>();
	const events = new Map<string, Handler>();
	const entries: Array<{ type: string; data: unknown }> = [];
	const messages: Array<{ message: string; options?: { deliverAs: string } }> =
		[];
	const statuses: Array<string | undefined> = [];
	const notifications: Array<{ message: string; level: string }> = [];
	const selections: Array<{ title: string; values: string[] }> = [];
	const selectionResponses = [...(options.selectionResponses ?? [])];
	const branch = options.branch ?? [
		{ type: "custom", customType: STATE_ENTRY_TYPE, data: { active: false } },
	];

	const pi = {
		registerFlag() {},
		registerCommand(name: string, options: { handler: Handler }) {
			commands.set(name, options.handler);
		},
		on(name: string, handler: Handler) {
			events.set(name, handler);
		},
		appendEntry(type: string, data: unknown) {
			entries.push({ type, data });
		},
		getFlag() {
			return options.flag ?? false;
		},
		sendUserMessage(message: string, sendOptions?: { deliverAs: string }) {
			messages.push({ message, options: sendOptions });
		},
	} as unknown as ExtensionAPI;

	const ctx = {
		cwd: "/tmp/pi-pstack-test",
		hasUI: true,
		thinkingLevel: options.thinkingLevel ?? "high",
		scopedModels: (options.scopedModels ?? []).map((model) => ({ model })),
		modelRegistry: {
			getAvailable: () => options.availableModels ?? [],
			getProviderDisplayName: (provider: string) => provider.toUpperCase(),
			getProviderAuthStatus: (provider: string) =>
				options.authStatuses?.[provider] ?? {
					configured: true,
					source: "stored",
				},
		},
		sessionManager: { getBranch: () => branch },
		isProjectTrusted: () => false,
		isIdle: () => options.idle ?? true,
		ui: {
			theme: { fg: (_color: string, text: string) => text },
			setStatus: (_id: string, value: string | undefined) =>
				statuses.push(value),
			notify(message: string, level: string) {
				notifications.push({ message, level });
			},
			select(title: string, values: string[]) {
				selections.push({ title, values });
				return selectionResponses.shift();
			},
			confirm() {
				return false;
			},
		},
	} as unknown as ExtensionContext;

	pstackExtension(pi);
	return {
		commands,
		events,
		entries,
		messages,
		statuses,
		notifications,
		selections,
		branch,
		ctx,
	};
}

test("pstack setup excludes ambient providers from the current scope", async () => {
	const harness = createHarness({
		availableModels: [
			{ provider: "amazon-bedrock", id: "ambient-aws-model" },
			{ provider: "openai-codex", id: "logged-in-model" },
		],
		scopedModels: [
			{ provider: "amazon-bedrock", id: "ambient-aws-model" },
			{ provider: "openai-codex", id: "logged-in-model" },
		],
		authStatuses: {
			"amazon-bedrock": {
				configured: true,
				source: "environment",
				label: "AWS access keys",
			},
			"openai-codex": { configured: true, source: "stored" },
		},
	});

	await harness.commands.get("pstack-setup")?.("", harness.ctx);
	assert.deepEqual(harness.selections, [
		{
			title: "Analysis model (logged-in providers only)",
			values: [`${INHERIT_PARENT} (current)`, "openai-codex/logged-in-model"],
		},
	]);
	assert.deepEqual(harness.notifications, [
		{
			message: "Logged-in providers: OPENAI-CODEX [openai-codex, stored]",
			level: "info",
		},
	]);
});

test("pstack setup offers supported thinking levels for each role model", async () => {
	const modelRef = "openai-codex/gpt-5.6-sol";
	const harness = createHarness({
		availableModels: [
			{
				provider: "openai-codex",
				id: "gpt-5.6-sol",
				reasoning: true,
				thinkingLevelMap: { xhigh: "xhigh", max: "max" },
			},
		],
		thinkingLevel: "xhigh",
		selectionResponses: [modelRef, "xhigh (current Pi)", undefined],
	});

	await harness.commands.get("pstack-setup")?.("", harness.ctx);
	assert.deepEqual(harness.selections, [
		{
			title: "Analysis model (logged-in providers only)",
			values: [`${INHERIT_PARENT} (current)`, modelRef],
		},
		{
			title: `Analysis thinking level (${modelRef})`,
			values: [
				"xhigh (current Pi)",
				"off",
				"minimal",
				"low",
				"medium",
				"high",
				"max",
			],
		},
		{
			title: "Implementation model (logged-in providers only)",
			values: [`${INHERIT_PARENT} (current)`, modelRef],
		},
	]);
});

test("pstack setup stops when only ambient providers are ready", async () => {
	const harness = createHarness({
		availableModels: [{ provider: "amazon-bedrock", id: "ambient-aws-model" }],
		scopedModels: [{ provider: "amazon-bedrock", id: "ambient-aws-model" }],
		authStatuses: {
			"amazon-bedrock": {
				configured: true,
				source: "environment",
				label: "AWS access keys",
			},
		},
	});
	await harness.commands.get("pstack-setup")?.("", harness.ctx);
	assert.deepEqual(harness.selections, []);
	assert.deepEqual(harness.notifications, [
		{
			message:
				"No logged-in provider models in the current model scope. Environment-only providers are hidden. Run /login or update /scoped-models, then retry.",
			level: "warning",
		},
	]);
});

test("pstack commands toggle prompt injection and persist state", async () => {
	const harness = createHarness();
	assert.deepEqual(
		[...harness.commands.keys()],
		["pstack", "pstack-mode", "pstack-off", "pstack-status", "pstack-setup"],
	);

	await harness.events.get("session_start")?.({}, harness.ctx);
	assert.equal(
		await harness.events.get("before_agent_start")?.({ systemPrompt: "base" }),
		undefined,
	);

	await harness.commands.get("pstack")?.("do the task", harness.ctx);
	assert.deepEqual(harness.messages, [
		{ message: "do the task", options: undefined },
	]);
	assert.deepEqual(harness.entries.at(-1), {
		type: STATE_ENTRY_TYPE,
		data: { active: true },
	});

	const activePrompt = await harness.events.get("before_agent_start")?.({
		systemPrompt: "base",
	});
	assert.match(activePrompt.systemPrompt, /^base\n\n## pstack mode is active/);

	await harness.commands.get("pstack-off")?.("", harness.ctx);
	assert.deepEqual(harness.entries.at(-1), {
		type: STATE_ENTRY_TYPE,
		data: { active: false },
	});
	assert.equal(
		await harness.events.get("before_agent_start")?.({ systemPrompt: "base" }),
		undefined,
	);
	assert.deepEqual(harness.statuses, [undefined, "pstack", undefined]);
});

test("pstack steers a busy session", async () => {
	const harness = createHarness({ idle: false });
	await harness.events.get("session_start")?.({}, harness.ctx);
	await harness.commands.get("pstack")?.("redirect the task", harness.ctx);
	assert.deepEqual(harness.messages, [
		{ message: "redirect the task", options: { deliverAs: "steer" } },
	]);
});

test("pstack restores mode after session tree navigation", async () => {
	const harness = createHarness({ flag: true, branch: [] });
	await harness.events.get("session_start")?.({}, harness.ctx);
	assert.match(
		(await harness.events.get("before_agent_start")?.({ systemPrompt: "base" }))
			.systemPrompt,
		/pstack mode is active/,
	);

	harness.branch.push({
		type: "custom",
		customType: STATE_ENTRY_TYPE,
		data: { active: false },
	});
	await harness.events.get("session_tree")?.({}, harness.ctx);
	assert.equal(
		await harness.events.get("before_agent_start")?.({ systemPrompt: "base" }),
		undefined,
	);

	harness.branch.push({
		type: "custom",
		customType: STATE_ENTRY_TYPE,
		data: { active: true },
	});
	await harness.events.get("session_tree")?.({}, harness.ctx);
	assert.match(
		(await harness.events.get("before_agent_start")?.({ systemPrompt: "base" }))
			.systemPrompt,
		/pstack mode is active/,
	);
});
