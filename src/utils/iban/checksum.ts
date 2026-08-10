
/**
 * Calcula o checksum mod-97 (algoritmo padrão do IBAN) em blocos,
 * já que o número pode ser maior do que o suportado nativamente.
 */

export function mod97(digits: string): number {
  let checksum = digits.substring(0, 7);
  for (let offset = 7; offset < digits.length; offset += 7) {
    const fragment = checksum + digits.substring(offset, offset + 7);
    checksum = String(Number(fragment) % 97);
  }
  return Number(checksum);
}