import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { PlusIcon } from "react-native-heroicons/outline";

const Header = () => {
  const handleAddCard = () => {
    console.log("Add Card button pressed");
  };

  return (
    <View className="flex-row justify-between items-center px-4 pb-4">
      <View className="rounded-full overflow-hidden">
        <Image
          source={require("../../../assets/images/guy.jpg")}
          style={{ width: 40, height: 40 }}
        />
      </View>
      <TouchableOpacity
        onPress={handleAddCard}
        className="flex-col items-center"
      >
        <PlusIcon size={25} strokeWidth={2} color="black" />
        <Text className="text-black font-medium text-xs mt-1">Add Card</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Header;
