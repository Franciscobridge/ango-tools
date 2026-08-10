/**
 * Converte cada letra em número (A=10, B=11, ... Z=35), conforme o
 * algoritmo IBAN.
 */
export function letterToDigits(char: string): string {
  const code = char.charCodeAt(0);
  return String(code - 55);
}