
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";

import AppHeader from "@/components/shared/AppHeader";
import CustomTabBar from "../../../components/navigation/CustomTabBar";
import { theme } from "@/utils/theme";

export default function TabLayout() {
  return (
    <View style={styles.container}>
      <AppHeader />

      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          sceneStyle: {
            backgroundColor: theme.bg,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{ title: "Home" }}
        />
        <Tabs.Screen
          name="events"
          options={{ title: "Events" }}
        />
        <Tabs.Screen
          name="records"
          options={{ title: "Records" }}
        />
        <Tabs.Screen
          name="chatbot"
          options={{ title: "Chatbot" }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});
