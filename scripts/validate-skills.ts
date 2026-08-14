import { access, readdir, readFile, stat } from "node:fs/promises";
import { basename, dirname, join, relative, resolve } from "node:path";

const root = new URL("../skills/", import.meta.url);
const skillRoot = decodeURIComponent(root.pathname);
const names = new Map<string, string>();
let count = 0;
let markdownCount = 0;

async function validateLinks(path: string, text: string): Promise<void> {
	for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
		const target = match[1].split("#", 1)[0];
		if (!target || target.includes("://") || target.startsWith("mailto:"))
			continue;
		const resolved = resolve(dirname(path), decodeURIComponent(target));
		try {
			await access(resolved);
		} catch {
			throw new Error(
				`${relative(skillRoot, path)} links to missing ${target}`,
			);
		}
	}
}

function validateSkill(path: string, text: string): void {
	const relativePath = relative(skillRoot, path);
	const match = text.match(/^---\n([\s\S]*?)\n---\n/);
	if (!match) throw new Error(`${relativePath} has no YAML frontmatter`);
	const skillName = match[1].match(/^name:\s*([^\n]+)$/m)?.[1]?.trim();
	const descriptionMatch = match[1].match(
		/^description:\s*(?:"([^"]+)"|'([^']+)'|([^\n]+))$/m,
	);
	const description = descriptionMatch
		?.slice(1)
		.find((value) => value !== undefined)
		?.trim();
	if (!skillName) throw new Error(`${relativePath} has no name`);
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillName) || skillName.length > 64) {
		throw new Error(`${relativePath} has invalid name ${skillName}`);
	}
	if (basename(dirname(path)) !== skillName) {
		throw new Error(`${relativePath} does not match its directory name`);
	}
	if (!description || description.length > 1024) {
		throw new Error(`${relativePath} has no valid one-line description`);
	}
	if (names.has(skillName))
		throw new Error(`duplicate skill name ${skillName}`);
	names.set(skillName, path);
	count += 1;
}

async function validateMarkdown(path: string): Promise<void> {
	const text = await readFile(path, "utf8");
	await validateLinks(path, text);
	markdownCount += 1;
	if (basename(path) === "SKILL.md") validateSkill(path, text);
}

async function walk(directory: string): Promise<void> {
	try {
		for (const name of await readdir(directory)) {
			const path = join(directory, name);
			const info = await stat(path);
			if (info.isDirectory()) await walk(path);
			else if (name.endsWith(".md")) await validateMarkdown(path);
		}
	} catch (error) {
		throw new Error(
			`could not validate ${relative(skillRoot, directory) || "."}`,
			{ cause: error },
		);
	}
}

await walk(skillRoot);
if (count === 0) throw new Error("no skills found");
process.stdout.write(
	`Validated ${count} skills and ${markdownCount} Markdown files.\n`,
);
