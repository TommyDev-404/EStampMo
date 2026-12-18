import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animationDuration: 550,
        gestureEnabled: true,
      }}
     >
        
      <Stack.Screen
        name="scan"
        options={{
          presentation: "modal",
          animation: "fade_from_bottom",
        }}
      />
    </Stack>
  );
}