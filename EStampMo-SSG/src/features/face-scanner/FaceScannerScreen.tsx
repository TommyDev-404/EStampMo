
import { useCallback, useEffect, useRef, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Alert,
  PermissionsAndroid,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { CalendarDays, ChevronLeft, Flag, Layers } from "lucide-react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import Toast from "react-native-toast-message";
import { useScannerSounds } from "./hook/useScannerSounds";

import {
  getActiveEvents,
  type Event,
} from "@/local_db/repositories/eventRepository";
import {
  saveStamp,
  type StampColumn,
} from "@/local_db/repositories/stampingRepository";
import { getPhilippineDate, getPhilippineTime } from "@/lib/phDateTime";

import StampingModeSelector from "./components/StampingModeSelector";
import StampingModeSheet from "./components/StampingModeSheet";
import ScannerCamera from "./components/ScannerCamera";
import ScannerEventFooter from "./components/ScannerEventFooter";

import {
  COLUMN_LABELS,
  STAMPING_MODES,
  StampingSessionType,
  type ActiveEventStatus,
  type ScannerStatus,
  type StampType,
  type StudentRecognizedEvent,
} from "./types/scannerTypes";
import { FlagCeremony, getActiveFlagCeremonies, getAllFlagCeremonies } from "@/local_db/repositories/flagCeremonyRepository";

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const isWithinTimeRange = (
  currentTime: string,
  startTime: string,
  endTime: string,
) => {
  const current = toMinutes(currentTime);
  const start = toMinutes(startTime);
  const end = toMinutes(endTime);

  // Normal time range
  if (start <= end) {
    return current >= start && current < end;
  }

  // Supports time ranges that cross midnight
  return current >= start || current < end;
};

const isWithinDateRange = (
  currentDate: string,
  startDate: string,
  endDate: string,
) => {
  return currentDate >= startDate && currentDate <= endDate;
};

export default function FaceScannerScreen() {
  const { playAlreadyStamped, playSuccessStamped } = useScannerSounds();
  const insets = useSafeAreaInsets();

  const sheetRef = useRef<BottomSheet>(null);
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [ready, setReady] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [stampingType, setStampingType] = useState<StampingSessionType>("flag_ceremony");
  const [selectedStampType, setSelectedStampType] = useState<StampType>("morning_in");
  const [activeEvent, setActiveEvent] = useState<Event | null>(null);
  const [activeEventStatus, setActiveEventStatus] = useState<ActiveEventStatus>("loading");
  const [activeFlagCeremony, setActiveFlagCeremony] = useState<FlagCeremony | null>(null);
  const [scannerStatus, setScannerStatus] = useState<ScannerStatus>("ready");
  const [clock, setClock] = useState(() => ({
    date: getPhilippineDate(),
    time: getPhilippineTime(),
  }));
  
  useEffect(() => {
    const updateClock = () => {
      setClock({
        date: getPhilippineDate(),
        time: getPhilippineTime(),
      });
    };
  
    updateClock();
  
    const interval = setInterval(updateClock, 15_000);
  
    return () => clearInterval(interval);
  }, []);

  // Camera permission
  useEffect(() => {
    let cancelled = false;

    async function requestCameraPermission() {
      try {
        const granted = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.CAMERA,
        );

        if (granted) {
          if (!cancelled) {
            setHasCameraPermission(true);
          }
          return;
        }

        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: "Camera Permission",
            message: "Camera access is required for face recognition.",
            buttonPositive: "Allow",
            buttonNegative: "Deny",
          },
        );

        if (cancelled) return;

        const allowed = result === PermissionsAndroid.RESULTS.GRANTED;

        setHasCameraPermission(allowed);

        if (!allowed) {
          Alert.alert(
            "Camera Permission Required",
            "Allow camera access in your device settings to use the scanner.",
          );
        }
      } catch (error) {
        console.error("Camera permission error:", error);

        if (!cancelled) {
          setHasCameraPermission(false);

          Alert.alert(
            "Permission Error",
            "Unable to request camera permission.",
          );
        }
      }
    }

    void requestCameraPermission();

    return () => {
      cancelled = true;
    };
  }, []);

  // Load active event and flag ceremony
  useEffect(() => {
    let cancelled = false;

    async function loadActiveData() {
      try {
        setActiveEventStatus("loading");

        const date = getPhilippineDate();
        const time = getPhilippineTime();

        const [events, flagCeremonies] = await Promise.all([
          getActiveEvents(date, time),
          getActiveFlagCeremonies(date),
        ]);

        if (cancelled) return;

        const hasOneActiveEvent = events.length === 1;
        const hasMultipleActiveEvents = events.length > 1;
        const flagCeremony = flagCeremonies[0] ?? null;

        setActiveEvent(hasOneActiveEvent ? events[0] : null);
        setActiveEventStatus(
          hasMultipleActiveEvents
            ? "multiple"
            : hasOneActiveEvent
              ? "active"
              : "none",
        );
        setActiveFlagCeremony(flagCeremony);

        if (hasOneActiveEvent && flagCeremony) {
          setStampingType("both");
        } else if (hasOneActiveEvent) {
          setStampingType("event");
        } else if (flagCeremony) {
          setStampingType("flag_ceremony");
        }
      } finally {
        if (!cancelled) {
          setReady(true);
        }
      }
    }

    void loadActiveData();

    return () => {
      cancelled = true;
    };
  }, []);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }
    };
  }, []);

  const handleScannerReset = useCallback(() => {
    if (resetTimeoutRef.current) {
      clearTimeout(resetTimeoutRef.current);
    }

    resetTimeoutRef.current = setTimeout(() => {
      setScannerStatus("ready");
      resetTimeoutRef.current = null;
    }, 200);
  }, []);

  // Change stamping type without remounting the camera
  const handleStampingTypeChange = (type: StampingSessionType) => {
    if (stampingType === type) return;

    if (resetTimeoutRef.current) {
      clearTimeout(resetTimeoutRef.current);
      resetTimeoutRef.current = null;
    }

    sheetRef.current?.close();

    setStampingType(type);
    setScannerStatus("ready");
  };
  
  const handleStudentRecognized = useCallback(
    async (event: StudentRecognizedEvent) => {
      if (scannerStatus !== "ready") return;
  
      const { studentId } = event.nativeEvent;
      if (!studentId) return;
  
      setScannerStatus("processing");
  
      const stampDate = getPhilippineDate();
      const timestamp = new Date().toISOString();

      const columns: StampColumn[] =
        stampingType === "both"
          ? ["morning_in"]
          : selectedStampType === "morning_out_afternoon_in"
            ? ["morning_out", "afternoon_in"]
            : [selectedStampType];
  
      try {
        let eventAlreadyStamped = false;
        let flagAlreadyStamped = false;
        let savedSomething = false;
  
        if (stampingType === "event" || stampingType === "both") {
          if (!activeEvent) {
            throw new Error("No active event is available.");
          }
  
          for (const column of columns) {
            const result = await saveStamp({
              studentId,
              stampingType: "EVENT",
              eventId: activeEvent.id,
              stampDate,
              column,
              timestamp,
            });
  
            if (result.status === "ALREADY_STAMPED") {
              eventAlreadyStamped = true;
            } else {
              savedSomething = true;
            }
          }
        }
  
        if (
          stampingType === "flag_ceremony" ||
          stampingType === "both"
        ) {
          if (!activeFlagCeremony) {
            throw new Error("No active flag ceremony is available.");
          }
  
          const result = await saveStamp({
            studentId,
            stampingType: "FLAG_CEREMONY",
            ceremonyDateId: activeFlagCeremony.id,
            stampDate,
            column: "morning_in",
            timestamp,
          });
  
          if (result.status === "ALREADY_STAMPED") {
            flagAlreadyStamped = true;
          } else {
            savedSomething = true;
          }
        }
  
        if (!savedSomething) {
          playAlreadyStamped();
  
          Toast.show({
            type: "info",
            text1: "Already Stamped",
            text2:
              stampingType === "both"
                ? `${studentId} has already stamped for both.`
                : `${studentId} has already stamped for this session.`,
            position: "top",
            visibilityTime: 1800,
            topOffset: 60,
          });
        } else {
          playSuccessStamped();
  
          const message =
            stampingType === "both"
              ? eventAlreadyStamped || flagAlreadyStamped
                ? "Some stamps were already recorded. The remaining stamp was saved."
                : "Flag ceremony and event stamps saved successfully."
              : "Stamp recorded successfully.";
  
          Toast.show({
            type: "success",
            text1: "Stamp Recorded",
            text2: `${studentId}: ${message}`,
            position: "top",
            visibilityTime: 2200,
            topOffset: 60,
          });
        }
  
        setScannerStatus("success");
        handleScannerReset();
      } catch (error) {
        console.error("Failed to save stamping record:", error);
  
        Toast.show({
          type: "error",
          text1: "Stamp Failed",
          text2: "Could not save all stamping records. Please try again.",
          position: "top",
          visibilityTime: 2200,
          topOffset: 60,
        });
  
        setScannerStatus("error");
        handleScannerReset();
      }
    },
    [
      activeEvent,
      activeFlagCeremony,
      scannerStatus,
      selectedStampType,
      stampingType,
      handleScannerReset,
      playAlreadyStamped,
      playSuccessStamped,
    ],
  );
  
  const selectedMode =
    STAMPING_MODES.find((mode) => mode.value === selectedStampType) ??
    STAMPING_MODES[0];

  // use this when youre not testing the scanner - dont remove!
    /*
    const isFlagCeremonyTimeActive =
      activeFlagCeremony !== null &&
      isWithinTimeRange(clock.time, "06:00:00", "08:00:00");
    
    const isEventTimeActive =
      activeEvent !== null &&
      isWithinDateRange(
        clock.date,
        activeEvent.start_date,
        activeEvent.end_date,
      ) &&
      isWithinTimeRange(
        clock.time,
        activeEvent.start_time,
        activeEvent.end_time,
      );
    
    const canScan =
      ready &&
      hasCameraPermission === true &&
      (stampingType === "both"
        ? isEventTimeActive && isFlagCeremonyTimeActive
        : stampingType === "event"
          ? isEventTimeActive
          : isFlagCeremonyTimeActive) &&
      scannerStatus !== "error";
    */
    
  const canScan =
    ready &&
    hasCameraPermission === true &&
    (stampingType === "both"
      ? activeEventStatus === "active" &&
        activeEvent !== null &&
        activeFlagCeremony !== null
      : stampingType === "event"
        ? activeEventStatus === "active" && activeEvent !== null
        : activeFlagCeremony !== null) &&
    scannerStatus !== "error";

  const placeholderTitle = !ready
    ? "Loading scanner"
    : hasCameraPermission !== true
      ? "Camera unavailable"
      : stampingType === "event"
        ? activeEventStatus === "multiple"
          ? "Event selection required"
          : activeEventStatus === "error"
            ? "Unable to load events"
            : activeEventStatus === "loading"
              ? "Checking event"
              : activeEventStatus === "none"
                ? "No active event"
                : "Scanner paused"
        : !activeFlagCeremony
          ? "No scheduled flag ceremony"
          : "Scanner paused";
  
  const placeholderMessage =
    !ready
      ? "Loading locally available events."
      : hasCameraPermission !== true
        ? "Grant camera permission to start scanning."
        : stampingType === "both"
          ? "A single scan records Morning In attendance for both the flag ceremony and the active event."
          : stampingType === "event"
            ? activeEventStatus === "multiple"
              ? "More than one event is currently active."
              : activeEventStatus === "error"
                ? "Unable to load active events from local storage."
                : activeEventStatus === "none"
                  ? "No active event is available for stamping."
                  : "The camera will be available when the scanner is ready."
            : !activeFlagCeremony
              ? "No flag ceremony is scheduled for today."
              : "The camera will be available when the scanner is ready.";
  
  return (
    <View style={styles.safeArea}>
      <StatusBar style="light" />

      <View
        style={[
          styles.screen,
          {
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 12,
            paddingLeft: Math.max(insets.left, 20),
            paddingRight: Math.max(insets.right, 20),
          },
        ]}
      >
        {/* Header */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              }
            }}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <ChevronLeft size={22} color="#FAFAFA" strokeWidth={2} />
          </Pressable>

          <View style={styles.titleContainer}>
            <Text style={styles.screenTitle}>Face Recognition</Text>

            <View style={styles.subtitleRow}>
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: canScan ? "#4ADE80" : "#71717A",
                  },
                ]}
              />

              <Text style={styles.screenSubtitle}>
                {canScan ? "Scanner ready" : "Scanner standby"}
              </Text>
            </View>
          </View>
        </View>

        {/* Scanner Controls */}
        <View style={styles.controlsContainer}>
          {/* Stamping Type */}
          <View style={styles.typeOptions}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{
                selected: stampingType === "flag_ceremony",
              }}
              style={[
                styles.typeOption,
                stampingType === "flag_ceremony" && styles.typeOptionActive,
              ]}
              onPress={() => handleStampingTypeChange("flag_ceremony")}
            >
              <Flag
                size={14}
                color={
                  stampingType === "flag_ceremony" ? "#C4B5FD" : "#71717A"
                }
              />
              <Text
                style={[
                  styles.typeOptionText,
                  stampingType === "flag_ceremony" &&
                    styles.typeOptionTextActive,
                ]}
              >
                Flag Ceremony
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: stampingType === "event" }}
              style={[
                styles.typeOption,
                stampingType === "event" && styles.typeOptionActive,
              ]}
              onPress={() => handleStampingTypeChange("event")}
            >
              <CalendarDays
                size={14}
                color={stampingType === "event" ? "#C4B5FD" : "#71717A"}
              />
              <Text
                style={[
                  styles.typeOptionText,
                  stampingType === "event" && styles.typeOptionTextActive,
                ]}
              >
                Event
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: stampingType === "both" }}
              style={[
                styles.typeOption,
                stampingType === "both" && styles.typeOptionActive,
              ]}
              onPress={() => handleStampingTypeChange("both")}
            >
              <Layers
                size={14}
                color={stampingType === "both" ? "#C4B5FD" : "#71717A"}
              />
              <Text
                style={[
                  styles.typeOptionText,
                  stampingType === "both" && styles.typeOptionTextActive,
                ]}
              >
                Both
              </Text>
            </Pressable>
          </View>

          {/* Event Stamping Mode */}
          {stampingType === "event" && (
            <StampingModeSelector
              label={selectedMode.label}
              onPress={() => sheetRef.current?.snapToIndex(0)}
            />
          )}
        </View>

        {/* Camera - Always mounted */}
        <ScannerCamera
          enabled={canScan}
          onStudentRecognized={handleStudentRecognized}
          placeholderTitle={placeholderTitle}
          placeholderMessage={placeholderMessage}
        />

        {/* Footer */}
        <ScannerEventFooter
          event={stampingType === "event" ? activeEvent : null}
          status={stampingType === "event" ? activeEventStatus : "active"}
          title={stampingType === "both" ? `Flag Ceremony + Event Morning In` : placeholderTitle}
          message={placeholderMessage}
          type={stampingType}
        />

        {/* Event Stamping Mode Sheet */}
        {stampingType === "event" && (
          <StampingModeSheet
            ref={sheetRef}
            selected={selectedStampType}
            onSelect={setSelectedStampType}
            onClose={() => sheetRef.current?.close()}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#09090B",
  },
  screen: {
    flex: 1,
    gap: 16,
  },
  topBar: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 2,
  },
  backButton: {
    position: "absolute",
    left: 0,
    zIndex: 1,
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#18181B",
    borderWidth: 1,
    borderColor: "#27272A",
  },
  backButtonPressed: {
    backgroundColor: "#27272A",
  },
  titleContainer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  screenTitle: {
    color: "#FAFAFA",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: -0.3,
    textAlign: "center",
  },
  subtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  screenSubtitle: {
    color: "#A1A1AA",
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
  },
  controlsContainer: {
    gap: 8,
  },
  typeOptions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    width: "100%",
    gap: 6,
  },
  typeOption: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 6,
    borderRadius: 8,
  },
  typeOptionActive: {
    backgroundColor: "#27272A",
  },
  typeOptionText: {
    color: "#71717A",
    fontSize: 12,
    fontWeight: "500",
  },
  typeOptionTextActive: {
    color: "#FAFAFA",
    fontWeight: "600",
  },
});
