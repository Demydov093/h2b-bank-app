import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { HomeIcon, UserPlusIcon } from "react-native-heroicons/outline";
import Toast from "react-native-toast-message"; // 👈 import Toast
import "../../global.css";

const RootLayout: React.FC = () => {
  return (
    <>
      <StatusBar style="dark" />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "black",
          tabBarInactiveTintColor: "gray",
          tabBarShowLabel: true,
        }}
        initialRouteName="dashboard"
      >
        <Tabs.Screen
          name="dashboard"
          options={{
            title: "Dashboard",
            tabBarIcon: ({ color, size }) => (
              <HomeIcon color={color} size={28} />
            ),
            tabBarStyle: { paddingTop: 0 },
          }}
        />
        <Tabs.Screen
          name="referral"
          options={{
            title: "Referral",
            tabBarIcon: ({ color, size }) => (
              <UserPlusIcon color={color} size={28} />
            ),
            tabBarStyle: { paddingTop: 0 },
          }}
        />
      </Tabs>

      <Toast />
    </>
  );
};

export default RootLayout;
