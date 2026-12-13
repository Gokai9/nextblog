// Repo-specific mechanical rules for nextblog.
// These are deterministic checks (fixed syntactic patterns), not judgement calls.
// Judgement calls live in CODING_STANDARDS.md.

const BANNED_VALUES = [/\bmax-w-256\.25\b/];

// Hardcoded color-scale tokens (e.g. bg-gray-900, text-blue-600, border-gray-200).
// The design system uses Tailwind v4 semantic tokens (bg-background, text-foreground,
// border-border, …). Scoped to components/ — route pages and app/componets/ are
// legacy Phase-4 scope and not yet migrated.
const HARDCODED_COLOR = /\b(bg|text|border|ring|divide|outline|accent|caret|placeholder)-(gray|slate|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+\b/g;

function extractClassStringValues(node) {
  const values = [];
  if (!node) return values;
  if (node.type === 'Literal' && typeof node.value === 'string') {
    values.push({ node, value: node.value });
  } else if (node.type === 'TemplateLiteral') {
    for (const quasi of node.quasis) {
      if (quasi.value && quasi.value.cooked != null) {
        values.push({ node: quasi, value: quasi.value.cooked });
      }
    }
  }
  return values;
}

function createNoBannedValues(context) {
  return {
    JSXAttribute(node) {
      const name = node.name && node.name.name;
      if (name !== 'className' && name !== 'class') return;
      if (!node.value) return;
      for (const { node: valueNode, value } of extractClassStringValues(node.value)) {
        for (const re of BANNED_VALUES) {
          if (re.test(value)) {
            context.report({
              node: valueNode,
              message: `Banned Tailwind value '${value.replace(re, '$&')}'. Use a named token/constant instead (e.g. max-w-6xl).`,
            });
          }
        }
      }
    },
  };
}

function createNoHardcodedColors(context) {
  return {
    JSXAttribute(node) {
      const name = node.name && node.name.name;
      if (name !== 'className' && name !== 'class') return;
      if (!node.value) return;
      for (const { node: valueNode, value } of extractClassStringValues(node.value)) {
        const matches = Array.from(value.matchAll(HARDCODED_COLOR), (m) => m[0]);
        if (!matches.length) continue;
        for (const token of matches) {
          context.report({
            node: valueNode,
            message: `Hardcoded color '${token}'. Use a Tailwind v4 semantic token (e.g. bg-background, text-foreground, border-border).`,
          });
        }
      }
    },
  };
}

// A `destructive` variant must deepen its own destructive tone on hover
// (`hover:bg-destructive-*`), never shift to a different accent color.
// Mechanical check on object property values named `destructive`.
function createNoDestructiveHoverAccent(context) {
  return {
    Property(node) {
      const key = node.key;
      const keyName = key && key.name;
      if (!keyName || !/destructive/.test(keyName)) return;
      if (node.value.type !== 'Literal' || typeof node.value.value !== 'string') return;
      const hoverBgs = node.value.value.match(/hover:bg-\S+/g);
      if (!hoverBgs) return;
      for (const match of hoverBgs) {
        if (!/hover:bg-destructive-/.test(match)) {
          context.report({
            node: node.value,
            message: `Destructive variant uses '${match}' on hover; it must deepen its own destructive tone (hover:bg-destructive-*), never shift to a different accent color.`,
          });
        }
      }
    },
  };
}

// File location: shared components must live in components/ (page sections)
// or components/ui/ (design-system primitives), never in the legacy misspelled
// app/componets/ folder. Mechanical check on file path.
function createNoWrongComponentLocation(context) {
  const filename = context.filename || '';
  if (!filename.includes('app/componets/')) return {};
  return {
    Program(node) {
      context.report({
        node,
        message: "Component files must not live in app/componets/ (misspelled legacy folder). Move to components/ (page sections) or components/ui/ (design-system primitives).",
      });
    },
  };
}

module.exports = {
  rules: {
    'no-banned-tailwind-values': { create: createNoBannedValues },
    'no-hardcoded-colors': { create: createNoHardcodedColors },
    'no-wrong-component-location': { create: createNoWrongComponentLocation },
    'no-destructive-hover-accent': { create: createNoDestructiveHoverAccent },
  },
};
