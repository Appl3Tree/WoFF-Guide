// WoFF Maxima spoiler redaction rules.
// Protects late-game story identities and postgame superboss reveals when spoilerSafe === true,
// while NEVER redacting Prologue companions (Serafie, Tama), mechanics, chest locations, or pickup instructions.
const SPOILER_REPLACEMENTS: readonly [RegExp, string][] = [
  [/(?:\bThe\s+)?\bExnine\s+Bahamut['’]s\b/gi, "The Exnine Final Boss's"],
  [/(?:\bThe\s+)?\bExnine\s+Bahamut\b/gi, 'The Exnine Final Boss'],
  [/(?:\bThe\s+)?\bEnhanced\s+Brandelis['’]s\b/gi, "The Enhanced Bahamutian Sovereign's"],
  [/(?:\bThe\s+)?\bEnhanced\s+Brandelis\b/gi, 'The Enhanced Bahamutian Sovereign'],
  [/\bBrandelis['’]s\b/gi, "The Bahamutian Sovereign's"],
  [/\bBrandelis\b/gi, 'The Bahamutian Sovereign'],
  [/(?:\bThe\s+)?\bKnight\s+in\s+the\s+Golden\s+Mask['’]s\b/gi, "The Masked Commander's"],
  [/(?:\bThe\s+)?\bKnight\s+in\s+the\s+Golden\s+Mask\b/gi, 'The Masked Commander'],
  [/\bSegwarides['’]s\b/gi, "The Masked Commander's"],
  [/\bSegwarides\b/gi, 'The Masked Commander'],
  [/(?:\bThe\s+)?\bPellinore['’]s\b/gi, "The Plumed Knight's"],
  [/(?:\bThe\s+)?\bPellinore\b/gi, 'The Plumed Knight'],
  [/\bEnna\s+Kros['’]s\b/gi, "The Creator of Grymoire's"],
  [/\bEnna\s+Kros\b/gi, 'The Creator of Grymoire'],
  [/\bTamamohim[eé]['’]s(?![A-Za-zÀ-ÿ])/gi, "Tama's True Form's"],
  [/\bTamamohim[eé](?![A-Za-zÀ-ÿ])/gi, "Tama's True Form"],
  [/(?:\bThe\s+)?\bImmortal\s+Dark\s+Dragon['’]s\b/gi, "The Sealed Secret Dragon's"],
  [/(?:\bThe\s+)?\bImmortal\s+Dark\s+Dragon\b/gi, 'The Sealed Secret Dragon'],
  [/\bDiva\s+Serafie['’]s\b/gi, "Serafie's Postscript Form's"],
  [/\bDiva\s+Serafie\b/gi, "Serafie's Postscript Form"],
  [/\bHauyn['’]s\b/gi, "The Mysterious Guide's"],
  [/\bHauyn\b/gi, 'The Mysterious Guide'],
  [/(?:\bThe\s+)?\bCogna\s+Invasion\b/gi, 'Late-Game World Crisis'],
  [/\bNine\s+Wood\s+Hills(?:['’]s?)?\s+true\s+nature\b/gi, "Nine Wood Hills' secret"],
  [/\btrue\s+nature\s+of\s+Nine\s+Wood\s+Hills\b/gi, "Nine Wood Hills' secret"],
];

export function redactSpoilers(text: string, spoilerSafe: boolean): string {
  if (!spoilerSafe) return text;
  let out = text;
  for (const [pattern, replacement] of SPOILER_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function cleanSpoilerText(text: string, spoilerSafe: boolean): string {
  return redactSpoilers(text, spoilerSafe);
}

export function safeTitle(
  realTitle: string,
  spoilerSafeTitle: string | undefined,
  spoilerSafe: boolean,
): string {
  if (!spoilerSafe) return realTitle;
  return spoilerSafeTitle ? redactSpoilers(spoilerSafeTitle, true) : redactSpoilers(realTitle, true);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollElementIntoView(el: HTMLElement | null): void {
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  if (!el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}

export function scrollAndFocusElement(id: string): void {
  if (typeof document === 'undefined' || !id) return;
  scrollElementIntoView(document.getElementById(id));
}
