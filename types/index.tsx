// types.ts (or directly in this file)
export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: string;
}

export interface Card {
  id: string | number;
  amount: string | number;
  cardNumber: string;
  gradientColors?: string[];
  textColor?: string;
  expirationDate: string;
  cvv: string | number;
}

export type CurrencyItem = {
  label: string;
  value: string;
};
