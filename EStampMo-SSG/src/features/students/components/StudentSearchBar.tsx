import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { Search, X } from "lucide-react-native";

type StudentSearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function StudentSearchBar({
  value,
  onChangeText,
}: StudentSearchBarProps) {
  return (
    <View style={styles.container}>
      <Search
        size={18}
        color="#94A3B8"
        strokeWidth={2}
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search name or student ID..."
        placeholderTextColor="#94A3B8"
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
      />

      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText("")}
          hitSlop={10}
          style={styles.clearButton}
        >
          <X
            size={16}
            color="#94A3B8"
            strokeWidth={2.5}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 46,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#E8E8EC",
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 14,
    color: "#1E293B",
    fontFamily: "Inter",
  },
  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F1F2F4",
  },
});