import { Text, FlatList, useWindowDimensions, View } from "react-native";
import { router } from "expo-router";

import ProgramCard from "@/components/ProgramsCard";

import { universities } from "@/data/universities";

export default function Home() {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const numColumns = isTablet ? 2 : 1;

  return (
    <View className="flex-1 bg-gray-100 p-5">
      <Text className="text-3xl font-bold mb-6">Study Abroad Explorer</Text>

      <FlatList
        data={universities}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        key={numColumns}
        columnWrapperStyle={
          numColumns > 1 ? { justifyContent: "space-between" } : undefined
        }
        renderItem={({ item }) => (
          <View className={numColumns > 1 ? "flex-1 mx-1" : "flex-1"}>
            <ProgramCard
              item={item}
              onPress={() =>
                router.push({
                  pathname: "/details/[id]",
                  params: { id: item.id.toString() },
                })
              }
            />
          </View>
        )}
      />
    </View>
  );
}
