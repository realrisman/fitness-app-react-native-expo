import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

type LogoBrandingProps = {
  isJoin?: boolean;
};

const LogoBranding = (props: LogoBrandingProps) => {
  return (
    <View className="items-center mb-8">
      <View className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl items-center justify-center mb-4 shadow-lg">
        <Ionicons name="fitness" size={40} color="white" />
      </View>
      <Text className="text-3xl font-bold text-gray-900 mb-2">{`${props.isJoin ? "Join " : ""}FitTracker`}</Text>
      <Text className="text-lg text-gray-600 text-center">
        Track your fitness journey{"\n"}and reach your goals
      </Text>
    </View>
  );
};

export default LogoBranding;
