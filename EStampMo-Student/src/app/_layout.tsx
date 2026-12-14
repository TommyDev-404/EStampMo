
import "@/services/background/pendingSyncTask";

import { useEffect } from "react";
import * as Network from "expo-network";

import { useAuth } from "@/context/AuthContext";
import {
  AppInitProvider,
  useAppBootstrap,
} from "@/providers/AppInitProvider";
import { StampingSyncProvider } from "@/providers/StampingSyncProvider";

import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { Stack } from "expo-router";

import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider } from "@/context/AuthContext";
import Toast from "react-native-toast-message";
import { toastConfig } from "@/components/shared/CustomToast";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
  },
});

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <KeyboardProvider>
        <GestureHandlerRootView style={styles.root}>
          <BottomSheetModalProvider>
            <QueryClientProvider client={queryClient}>
              <AppInitProvider>
                <StampingSyncProvider>
                  <AuthProvider>
                    <RootNavigator />

                    <Toast
                      config={toastConfig}
                      position="top"
                      topOffset={60}
                      visibilityTime={1800}
                    />
                  </AuthProvider>
                </StampingSyncProvider>
              </AppInitProvider>
            </QueryClientProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}

function RootNavigator() {
  //const { ssgOfficer, isLoading: isAuthLoading } = useAuth();

  //const isAuthenticated = !!ssgOfficer;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        animationDuration: 550,
      }}
    >
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(app)" />
    </Stack>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 28,
  },
  loadingText: {
    marginTop: 12,
    color: "#71717A",
    fontSize: 14,
  },
  errorTitle: {
    color: "#18181B",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  errorMessage: {
    marginTop: 8,
    color: "#71717A",
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },
  retryButton: {
    marginTop: 20,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#7C3AED",
  },
  retryButtonPressed: {
    opacity: 0.8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
