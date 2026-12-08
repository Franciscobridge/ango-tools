# @ango-tools/validate

Biblioteca de validação de documentos e dados financeiros de Angola.

## Instalação

```bash
npm install @ango-tools/validate
```

## Uso

### Número de Bilhete de Identidade (BI)

```ts
import { validateBI } from "@ango-tools/validate";

validateBI("123456789AB123");
// { isValid: true, code: "VALID_NUM_BI" }

validateBI("123456789AB12");
// { isValid: false, code: "INVALID_NUM_BI" }
```

### IBAN

```ts
import { validateIban } from "@ango-tools/validate";

validateIban("AO32004000001234567891057");
// {
//   isValid: true,
//   code: "VALID_IBAN",
//   details: {
//     code: "0040",
//     swift: "BAIPAOLU",
//     name: "BAI",
//     fullname: "Banco Angolano de Investimento"
//   }
// }
```

### Códigos bancários

```ts
import { CODE_LIST } from "@ango-tools/validate";

CODE_LIST.AO.agency["0040"];
// { code: "0040", swift: "BAIPAOLU", sname: "BAI", fname: "Banco Angolano de Investimento" }
```

### Número de Telefone

```ts
import { validatePhone } from "@ango-tools/validate";

validatePhone("+244 923 456 789");
// {
//   isValid: true,
//   code: "VALID_PHONE",
//   details: {
//     operator: "unitel",
//     prefix: "92",
//     number: "923456789",
//     international: "+244923456789"
//   }
// }

validatePhone("951234567");
// {
//   isValid: true,
//   code: "VALID_PHONE",
//   details: {
//     operator: "africell",
//     prefix: "95",
//     number: "951234567",
//     international: "+244951234567"
//   }
// }
```

## API

| Importação | Função | Retorno |
| --- | --- | --- |
| `@ango-tools/validate` | `validateBI(value: string)` | `TypeValidationResponse` |
| `@ango-tools/validate` | `validateIban(iban: string)` | `TypeValidationResponse & { details?: IbanInfo } \| null` |
| `@ango-tools/validate` | `validatePhone(value: string)` | `TypeValidationResponse & { details?: PhoneInfo }` |

## Desenvolvimento

```bash
npm run build       # compila com tsup (ESM + CJS + tipos)
npm run lint        # verifica estilo e regras com eslint
npm test            # roda os testes (vitest)
npm run typecheck   # verificação de tipos
```

## Licença

MIT
