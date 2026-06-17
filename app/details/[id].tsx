import { View, Text, Image, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

import { universities } from "@/data/universities";

export default function Details() {
  const { id } = useLocalSearchParams();
  const university = universities.find((item) => item.id === Number(id));

  if (!university) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-5">
        <Text className="text-lg text-gray-500">University not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <Image
        source={{ uri: university.image }}
        className="w-full h-56"
        resizeMode="contain"
      />

      <View className="p-5">
        <Text className="text-3xl font-bold">{university.university}</Text>

        <Text className="text-lg text-gray-500 mt-2">
           {university.country}
        </Text>

        <Text className="text-sm font-semibold text-gray-400 mt-6 uppercase">
          About this program
        </Text>
        <Text className="mt-2 text-base text-gray-700 leading-6">
          {university.description}
        </Text>
      </View>
    </ScrollView>
  );
}
