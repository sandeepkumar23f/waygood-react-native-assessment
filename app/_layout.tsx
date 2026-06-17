import "../global.css";

import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Study Abroad Explorer",
        }}
      />

      <Stack.Screen
        name="details/[id]"
        options={{
          title: "University Details",
        }}
      />
    </Stack>
  );
}
