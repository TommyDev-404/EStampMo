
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

import {
  checkPendingSync,
  registerPendingSyncTask,
} from "@/services/background/pendingSyncTask";

import {
  configureNotificationHandler,
  initializeNotifications,
} from "@/services/background/notificationSetup";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
  },
});

export default function RootLayout() {
  useEffect(() => {
    let mounted = true;

    configureNotificationHandler();

    async function initialize() {
      try {
        console.log("[PendingSync] Initializing notifications");

        const permissionGranted = await initializeNotifications();

        if (!mounted || !permissionGranted) {
          console.log("[PendingSync] Notification permission unavailable");
          return;
        }

        // Register periodic background checking.
        await registerPendingSyncTask();

        if (!mounted) return;

        // Check pending records immediately on app startup.
        console.log("[PendingSync] Running startup check");

        await checkPendingSync();
      } catch (error) {
        console.error("[PendingSync] Initialization failed:", error);
      }
    }

    initialize();

    // Listen for internet connection changes.
    const subscription = Network.addNetworkStateListener((network) => {
      if (
        network.isConnected === true &&
        network.isInternetReachable === true
      ) {
        console.log("[PendingSync] Internet connection available");

        checkPendingSync();
      }
    });

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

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
  const { ssgOfficer, isLoading: isAuthLoading } = useAuth();

  const {
    isInitialized,
    isInitializing,
    initializationError,
    retryInitialization,
  } = useAppBootstrap();

  if (isInitializing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color="#7C3AED" />
        <Text style={styles.loadingText}>Preparing eStampMo...</Text>
      </View>
    );
  }

  if (!isInitialized) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorTitle}>
          Unable to initialize eStampMo
        </Text>

        <Text style={styles.errorMessage}>
          {initializationError?.message ??
            "The local database could not be initialized."}
        </Text>

        <Pressable
          onPress={retryInitialization}
          style={({ pressed }) => [
            styles.retryButton,
            pressed && styles.retryButtonPressed,
          ]}
        >
          <Text style={styles.retryButtonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const isAuthenticated = !!ssgOfficer;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        animationDuration: 550,
      }}
    >
      {/*
      
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      */}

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
