import { Image, Text, TouchableOpacity, View } from "react-native";

import { University } from "../types/university";

interface Props {
  item: University;
  onPress: () => void;
}

export default function ProgramCard({ item, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-xl p-4 mb-4 shadow flex-row items-center"
    >
      <Image
        source={{ uri: item.image }}
        className="w-16 h-16 rounded-lg mr-4"
        resizeMode="cover"
      />

      <View className="flex-1">
        <Text className="text-xl font-bold">{item.university}</Text>
        <Text className="text-gray-500 mt-1">🌍 {item.country}</Text>
        <Text className="mt-2 text-gray-700" numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
