// Reads and writes Mermaid Configuration inside the YAML frontmatter that
// Mermaid Source carries, so theme choices stay portable with the Diagram.

const FRONTMATTER_RE = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n?/;

type FrontmatterParts = {
  frontmatter: string | null;
  body: string;
};

function splitFrontmatter(source: string): FrontmatterParts {
  const match = source.match(FRONTMATTER_RE);
  if (!match) {
    return { frontmatter: null, body: source };
  }
  return { frontmatter: match[1], body: source.slice(match[0].length) };
}

export function stripMermaidFrontmatter(source: string): string {
  return splitFrontmatter(source).body;
}

const CONFIG_LINE_RE = /^config:[ \t]*$/;
const THEME_LINE_RE = /^\s+theme:/;

// The index of the `theme:` line within a config block, or -1. Scanning stops
// at the first non-indented line, which marks the end of the config block.
function findThemeLineIndex(lines: string[], configIndex: number): number {
  for (let index = configIndex + 1; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.trim() === "") {
      continue;
    }
    if (!/^\s/.test(line)) {
      break;
    }
    if (THEME_LINE_RE.test(line)) {
      return index;
    }
  }
  return -1;
}

export function readMermaidConfigTheme(source: string): string | null {
  const { frontmatter } = splitFrontmatter(source);
  if (frontmatter === null) {
    return null;
  }

  const lines = frontmatter.split(/\r?\n/);
  const configIndex = lines.findIndex((line) => CONFIG_LINE_RE.test(line));
  if (configIndex === -1) {
    return null;
  }

  const themeLineIndex = findThemeLineIndex(lines, configIndex);
  if (themeLineIndex === -1) {
    return null;
  }

  return lines[themeLineIndex].replace(/^\s+theme:[ \t]*/, "").trim();
}

export function applyMermaidConfigTheme(source: string, theme: string): string {
  const { frontmatter, body } = splitFrontmatter(source);

  if (frontmatter === null) {
    return `---\nconfig:\n  theme: ${theme}\n---\n${body}`;
  }

  const lines = frontmatter.split(/\r?\n/);
  const configIndex = lines.findIndex((line) => CONFIG_LINE_RE.test(line));

  if (configIndex === -1) {
    lines.push("config:", `  theme: ${theme}`);
  } else {
    const themeLineIndex = findThemeLineIndex(lines, configIndex);
    if (themeLineIndex === -1) {
      lines.splice(configIndex + 1, 0, `  theme: ${theme}`);
    } else {
      const indent = lines[themeLineIndex].match(/^\s*/)?.[0] ?? "  ";
      lines[themeLineIndex] = `${indent}theme: ${theme}`;
    }
  }

  return `---\n${lines.join("\n")}\n---\n${body}`;
}
