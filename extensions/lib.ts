export interface PstackConfig {
	defaultOn: boolean;
	models: {
		analysis: string;
		implementation: string;
		review: string[];
	};
}

export interface PstackConfigInput {
	defaultOn?: unknown;
	models?: {
		analysis?: unknown;
		implementation?: unknown;
		review?: unknown;
	};
}

export interface SessionStateEntry {
	type: string;
	customType?: string;
	data?: unknown;
}

export const THINKING_LEVELS = [
	"off",
	"minimal",
	"low",
	"medium",
	"high",
	"xhigh",
	"max",
] as const;

export type ThinkingLevel = (typeof THINKING_LEVELS)[number];
export type ThinkingLevelMap = Partial<Record<ThinkingLevel, string | null>>;

export interface ModelIdentity {
	provider: string;
	id: string;
	reasoning?: boolean;
	thinkingLevelMap?: ThinkingLevelMap;
}

export interface ProviderAuthState {
	configured: boolean;
	source?: string;
}

export const STATE_ENTRY_TYPE = "pi-pstack-state";
export const INHERIT_PARENT = "inherit-parent";

export const DEFAULT_CONFIG: PstackConfig = {
	defaultOn: false,
	models: {
		analysis: INHERIT_PARENT,
		implementation: INHERIT_PARENT,
		review: [INHERIT_PARENT],
	},
};

function modelValue(value: unknown, fallback: string): string {
	if (typeof value !== "string") return fallback;
	const normalized = value.trim();
	if (normalized === INHERIT_PARENT || parseModelRef(normalized))
		return normalized;
	return fallback;
}

function reviewValues(value: unknown, fallback: string[]): string[] {
	if (!Array.isArray(value)) return fallback;
	const values = value.map((item) => modelValue(item, "")).filter(Boolean);
	const unique = [...new Set(values)].slice(0, 8);
	return unique.length > 0 ? unique : fallback;
}

export function mergeConfig(
	...inputs: Array<PstackConfigInput | undefined>
): PstackConfig {
	let config: PstackConfig = structuredClone(DEFAULT_CONFIG);

	for (const input of inputs) {
		if (!input || typeof input !== "object") continue;
		config = {
			defaultOn:
				typeof input.defaultOn === "boolean"
					? input.defaultOn
					: config.defaultOn,
			models: {
				analysis: modelValue(input.models?.analysis, config.models.analysis),
				implementation: modelValue(
					input.models?.implementation,
					config.models.implementation,
				),
				review: reviewValues(input.models?.review, config.models.review),
			},
		};
	}

	return config;
}

export function isSetupProviderAuth(auth: ProviderAuthState): boolean {
	return (
		auth.configured &&
		(auth.source === "stored" ||
			auth.source === "models_json_key" ||
			auth.source === "models_json_command")
	);
}

export function readyModelRefs(
	available: readonly ModelIdentity[],
	scoped: readonly ModelIdentity[] = [],
): string[] {
	const ref = (model: ModelIdentity) => `${model.provider}/${model.id}`;
	const ready = new Set(available.map(ref));
	const candidates = scoped.length > 0 ? scoped : available;
	return [...new Set(candidates.map(ref).filter((model) => ready.has(model)))];
}

export function restoreActiveState(
	entries: SessionStateEntry[],
	fallback: boolean,
): boolean {
	let active = fallback;
	for (const entry of entries) {
		if (entry.type !== "custom" || entry.customType !== STATE_ENTRY_TYPE)
			continue;
		const data = entry.data as { active?: unknown } | undefined;
		if (typeof data?.active === "boolean") active = data.active;
	}
	return active;
}

export function buildPstackPrompt(config: PstackConfig): string {
	return `## pstack mode is active

Use the pstack-mode skill for every non-trivial task. Read its SKILL.md before you plan or change files. Match one playbook and follow all of its gates. For a small conversational request, answer directly.

Core rules:
- Define the observable done condition before implementation.
- Name the data shape and its organizing structure before stateful code.
- Find the root cause before a bug fix.
- Prefer deletion and the smallest coherent change.
- Keep one writer per file or worktree.
- Treat builds, tests, types, and lint as checks. Also prove the behavior on the real artifact when possible.
- Ask the user only for product preferences, irreversible actions, secrets, or authority that tools cannot establish.
- Review delegated work yourself. Do not pass through a worker summary as your own verdict.
- Use subagent or workflow tools only when they are active and current system instructions permit them. Otherwise use independent sequential passes.

Configured model roles:
- analysis: ${config.models.analysis}
- implementation: ${config.models.implementation}
- review: ${config.models.review.join(", ")}

The value ${INHERIT_PARENT} means that the role uses the current Pi model and thinking level. A model suffix such as :xhigh sets the thinking level for that delegated role. Model configuration is guidance for an available delegation tool. It does not require delegation.`;
}

export function splitThinkingSuffix(value: string): {
	modelRef: string;
	thinkingLevel?: ThinkingLevel;
} {
	const separator = value.lastIndexOf(":");
	if (separator < 0) return { modelRef: value };
	const suffix = value.slice(separator + 1);
	const thinkingLevel = THINKING_LEVELS.find((level) => level === suffix);
	if (!thinkingLevel) return { modelRef: value };
	return { modelRef: value.slice(0, separator), thinkingLevel };
}

export function withThinkingLevel(
	modelRef: string,
	thinkingLevel: ThinkingLevel,
): string {
	if (modelRef === INHERIT_PARENT) return modelRef;
	return `${splitThinkingSuffix(modelRef).modelRef}:${thinkingLevel}`;
}

export function supportedThinkingLevels(
	model: ModelIdentity | undefined,
): ThinkingLevel[] {
	if (model?.reasoning === false) return ["off"];
	if (!model?.thinkingLevelMap)
		return THINKING_LEVELS.filter(
			(level) => level !== "xhigh" && level !== "max",
		);
	return THINKING_LEVELS.filter((level) => {
		const mapped = model.thinkingLevelMap?.[level];
		if (mapped === null) return false;
		if (level === "xhigh" || level === "max") return mapped !== undefined;
		return true;
	});
}

export function parseModelRef(
	value: string,
): { provider: string; model: string } | undefined {
	if (value.length > 256 || /[\s\u0000-\u001f\u007f]/u.test(value))
		return undefined;
	const slash = value.indexOf("/");
	if (slash <= 0 || slash === value.length - 1) return undefined;
	const provider = value.slice(0, slash);
	const model = value.slice(slash + 1);
	if (!/^[a-z0-9][a-z0-9._-]*$/i.test(provider)) return undefined;
	return { provider, model };
}
