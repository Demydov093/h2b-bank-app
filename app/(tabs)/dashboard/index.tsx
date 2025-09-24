import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Platform } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import Card from "../../../src/sections/dashboard/_Card";
import Header from "../../../src/sections/dashboard/_Header";
import Transactions from "../../../src/sections/dashboard/_Transactions";

import { cardsData, transactionsData } from "@/utils";
import "../../../global.css";

const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const initialCardNumber = cardsData[1]?.cardNumber?.slice(-4) ?? "";
  const [activeCardNumber, setActiveCardNumber] = useState(initialCardNumber);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "white",
        paddingTop: Platform.OS === "ios" ? -20 : 30,
      }}
    >
      <StatusBar style="dark" />
      <Header />
      <Card
        activeCardNumber={activeCardNumber}
        setActiveCardNumber={setActiveCardNumber}
      />
      <Transactions
        activeCardNumber={activeCardNumber}
        transactionsData={transactionsData}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
