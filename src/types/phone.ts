export type PhoneOperator = "africell" | "movicel" | "unitel";

export type PhoneInfo = {
  operator: PhoneOperator;
  prefix: string;
  number: string;
  international: string;
};
