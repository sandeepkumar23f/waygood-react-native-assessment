import { View, Text } from "react-native";

import { useLocalSearchParams } from "expo-router";

import { universities } from "../../data/universities";

export default function Details() {
  const { id } = useLocalSearchParams();

  const university = universities.find((item) => item.id === Number(id));

  return (
    <View className="flex-1 p-5 bg-white">
      <Text className="text-3xl font-bold">{university?.university}</Text>

      <Text className="text-lg mt-5">{university?.country}</Text>

      <Text className="mt-5 text-gray-700">{university?.description}</Text>
    </View>
  );
}
