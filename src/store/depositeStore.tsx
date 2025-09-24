import { Card } from "@/types";
import { create } from "zustand";

type DepositState = {
  amount: string;
  currency: string;
  card: Card | null;
  setDeposit: (amount: string, currency: string, card: Card) => void;
};

export const useDepositStore = create<DepositState>((set) => ({
  amount: "",
  currency: "PLN",
  card: null,
  setDeposit: (amount, currency, card) => set({ amount, currency, card }),
}));
