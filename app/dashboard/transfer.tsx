import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Button from "@/src/components/Button";
import AmountInput from "@/src/sections/transaction/_AmountInput";
import CardSelector from "@/src/sections/transaction/_CardSelector";
import Header from "@/src/sections/transaction/_Header";
import { useDepositStore } from "@/src/store/depositeStore";
import { Card } from "@/types";
import { cardsData } from "@/utils";

import { StatusBar } from "expo-status-bar";

type DropdownItem = {
  label: string;
  value: string;
  cardNumber: string;
  gradientColors: string[];
  textColor: string;
};

const TransferScreen: React.FC = () => {
  const router = useRouter();
  const setDeposit = useDepositStore((state) => state.setDeposit);

  const [amount, setAmount] = useState<string>("100");
  const [selectedCurrency, setSelectedCurrency] = useState<string>("PLN");
  const [openCurrency, setOpenCurrency] = useState<boolean>(false);
  const [selectedCard, setSelectedCard] = useState<string>(cardsData[0].id);
  const [loading, setLoading] = useState<boolean>(false);

  const items: DropdownItem[] = useMemo(
    () =>
      cardsData.map((c) => ({
        label: `*** ${c.cardNumber.slice(-4)}`,
        value: c.id,
        cardNumber: c.cardNumber,
        gradientColors: c.gradientColors,
        textColor: c.textColor,
      })),
    []
  );

  const selectedCardObj = useMemo<Card | undefined>(
    () => cardsData.find((c) => c.id === selectedCard),
    [selectedCard]
  );

  const handleDeposit = () => {
    if (!selectedCardObj) return;

    setLoading(true);
    setTimeout(() => {
      setDeposit(amount, selectedCurrency, selectedCardObj);
      setLoading(false);
      router.push("/dashboard/success");
    }, 3000);
  };

  return (
    <SafeAreaView className="flex-1 bg-white py-1">
      <StatusBar style="dark" backgroundColor="white" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View className="flex-1 px-2">
          <Header loading={loading} onBack={() => router.back()} />

          <AmountInput
            amount={amount}
            setAmount={setAmount}
            selectedCurrency={selectedCurrency}
            setSelectedCurrency={setSelectedCurrency}
            openCurrency={openCurrency}
            setOpenCurrency={setOpenCurrency}
            loading={loading}
          />

          <CardSelector
            items={items}
            selectedCard={selectedCard}
            setSelectedCard={setSelectedCard}
            selectedCardObj={selectedCardObj}
            loading={loading}
          />

          <View className="mt-auto w-full">
            <Button
              text={loading ? "" : "Deposit"}
              height={48}
              className="w-full flex-row items-center justify-center"
              onPress={handleDeposit}
              disabled={loading}
              loading={loading}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default TransferScreen;
