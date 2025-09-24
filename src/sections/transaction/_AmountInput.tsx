import { CurrencyItem } from "@/types";
import React, { useMemo } from "react";
import { Text, TextInput, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

const currencies = ["EUR", "USD", "PLN"];

type AmountInputProps = {
  amount: string;
  setAmount: (val: string) => void;
  selectedCurrency: string;
  setSelectedCurrency: React.Dispatch<React.SetStateAction<string>>;
  openCurrency: boolean;
  setOpenCurrency: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
};

const AmountInput: React.FC<AmountInputProps> = ({
  amount,
  setAmount,
  selectedCurrency,
  setSelectedCurrency,
  openCurrency,
  setOpenCurrency,
  loading,
}) => {
  const currencyItems: CurrencyItem[] = useMemo(
    () => currencies.map((c) => ({ label: c, value: c })),
    []
  );

  return (
    <View className="flex-row items-center justify-center mt-20 mb-16">
      <View className="flex-row items-center">
        <TextInput
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="numeric"
          style={{
            fontSize: 40,
            textAlign: "right",
            fontWeight: "800",
            fontFamily: "Inter",
          }}
          editable={!loading}
        />
        <View style={{ height: 50, justifyContent: "center" }}>
          <Text style={{ fontSize: 40, fontWeight: "500", lineHeight: 50 }}>
            {selectedCurrency}
          </Text>
        </View>
      </View>

      <View className="ml-2" style={{ height: 50, justifyContent: "center" }}>
        <DropDownPicker
          open={openCurrency}
          setOpen={setOpenCurrency}
          value={selectedCurrency}
          setValue={setSelectedCurrency}
          items={currencyItems}
          style={{
            borderWidth: 0,
            backgroundColor: "transparent",
            height: 50,
          }}
          containerStyle={{ width: 85 }}
          dropDownContainerStyle={{
            borderWidth: 1,
            borderColor: "#d1d5db",
            borderRadius: 8,
          }}
          zIndex={1000}
          zIndexInverse={3000}
          disabled={loading}
        />
      </View>
    </View>
  );
};

export default AmountInput;
