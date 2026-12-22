import type { DesignTokens, ColorTokenRole } from '@/types/domain';

function block(selector: string, variables: Record<string, string>) {
  return [selector + ' {', ...Object.entries(variables).map(([k, v]) => `  --${k}: ${v};`), '}'].join('\n');
}

function variables(tokens: DesignTokens, tailwind: boolean) {
  const colors = tokens.palette.map(({ role, hex }) => {
    const key = role.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
    return [(tailwind ? 'color-' : '') + key, hex];
  });
  return {
    ...Object.fromEntries(colors),
    'font-heading': `"${tokens.fonts.heading}", sans-serif`,
    'font-body': `"${tokens.fonts.body}", sans-serif`,
    'font-mono': `"${tokens.fonts.mono}", monospace`,
    [tailwind ? 'radius-card' : 'radius']: tokens.radius,
    [tailwind ? 'shadow-card' : 'shadow']: tokens.shadow,
  };
}

export function generateCssVariables(tokens: DesignTokens) {
  return tokens.cssVariables || block(':root', variables(tokens, false));
}

export function generateTailwindTheme(tokens: DesignTokens) {
  return tokens.tailwindSnippet || block('@theme', variables(tokens, true));
}

function foreground(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.45 ? '#FFFFFF' : '#09090B';
}

export function generateShadcnThemeCss(tokens: DesignTokens) {
  const color = (role: ColorTokenRole) => tokens.palette.find(c => c.role === role)?.hex;
  const background = color('background') ?? '#FFFFFF';
  const surface = color('surface') ?? background;
  const text = color('text') ?? '#09090B';
  const primary = color('primary') ?? text;
  const accent = color('accent') ?? primary;
  const border = color('border') ?? `color-mix(in srgb, ${text} 15%, ${background})`;
  return block(':root', {
    background, foreground: text, card: surface, 'card-foreground': text,
    popover: surface, 'popover-foreground': text,
    primary, 'primary-foreground': color('primaryForeground') ?? foreground(primary),
    secondary: surface, 'secondary-foreground': text, muted: surface,
    'muted-foreground': color('textMuted') ?? text, accent, 'accent-foreground': foreground(accent),
    border, input: border, ring: primary, radius: tokens.radius,
  });
}
