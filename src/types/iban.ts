export type TypeBankAgency = {
  code: string;
  swift: string;
  sname: string;
  fname: string;
}

export type TypeCountryConfig = {
  size: number;
  agency: Record<string, TypeBankAgency>;
}

export type TypeValidationResult = {
  checksum: number;
  details: TypeBankAgency | undefined;
}

export type IbanInfo = {
  code: string;
  swift: string;
  name: string;
  fullname: string;
}