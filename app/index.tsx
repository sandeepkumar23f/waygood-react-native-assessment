import { View, Text, FlatList } from "react-native";

import ProgramCard from "@/components/ProgramsCard";
import { universities } from "../data/universities";

import { router } from "expo-router";

export default function Home() {
  return (
    <View className="flex-1 bg-gray-100 p-5">
      <Text
        className="text-3xlfont-bold mb-6"
      >
        Study Abroad Explorer
      </Text>

      <FlatList
        data={universities}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProgramCard
            item={item}
            onPress={() =>
              router.push({
                pathname: "/details/[id]",
                params: {
                  id: item.id.toString(),
                },
              })
            }
          />
        )}
      />
    </View>
  );
}
