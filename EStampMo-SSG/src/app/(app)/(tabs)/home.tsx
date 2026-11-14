import { View } from "react-native";
import HomeTab from "@/features/home/HomeTab";

export default function HomeRoute() {
  return (
    <View style={{ flex: 1 }}>
      <HomeTab />
    </View>
  );
}