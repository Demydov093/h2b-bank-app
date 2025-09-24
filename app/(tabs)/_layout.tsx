import { useFonts } from "expo-font";
import { Tabs } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useCallback } from "react";
import { View } from "react-native";
import { HomeIcon, UserPlusIcon } from "react-native-heroicons/outline";
import "../../global.css";

SplashScreen.preventAutoHideAsync();

const RootLayout: React.FC = () => {
  const [fontLoaded] = useFonts({
    Inter: require("../../assets/fonts/Inter-VariableFont_opsz,wght.ttf"),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontLoaded]);

  if (!fontLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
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
    </View>
  );
};

export default RootLayout;
