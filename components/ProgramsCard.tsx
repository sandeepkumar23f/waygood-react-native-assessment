import { View, Text, TouchableOpacity } from "react-native";

import { University } from "../types/university";

interface Props {
  item: University;

  onPress: () => void;
}

export default function ProgramCard({ item, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-xl p-5 mb-4 shadow "
    >
      <Text className="text-xl font-bold">{item.university}</Text>

      <Text className="text-gray-500 mt-2">🌍 {item.country}</Text>

      <Text className="mt-3 text-gray-700">{item.description}</Text>
    </TouchableOpacity>
  );
}
