import { useEffect, useRef, useState } from "react";
import {
  BackHandler,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";

import { FullScreenWrapper } from "@/components/shared/FullScreenWrapper";
import { theme } from "@/utils/theme";

import AiHeader from "./components/AiHeader";
import AiMessage from "./components/AiMessages";
import ChatInput from "./components/ChatInput";
import { sendChatMessage } from "./api/ai.api";

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
  isTyping?: boolean;
};

export default function ChatbotScreen() {
  const [input, setInput] = useState("");
  const [behaviour, setBehaviour] = useState<"height" | undefined>("height");
  const [keyboardOffset, setKeyboardOffset] = useState(0);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm eStampMo Assistant.\n\nI'm here to help you with attendance records, events, flag ceremonies, student services, and other eStampMo-related questions.\n\nHow can I help you today?",
      sender: "bot",
    },
  ]);

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const showListener = Keyboard.addListener("keyboardDidShow", (event) => {
      setBehaviour("height");
      setKeyboardOffset(event.endCoordinates.height);
    });

    const hideListener = Keyboard.addListener("keyboardDidHide", () => {
      setBehaviour(undefined);
      setKeyboardOffset(0);
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  useEffect(() => {
    const backAction = () => {
      Keyboard.dismiss();
      return false;
    };

    const sub = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction,
    );

    return () => sub.remove();
  }, []);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({
      animated: true,
    });
  }, [messages]);

  const sendMessage = async () => {
    const trimmedMessage = input.trim();

    if (!trimmedMessage) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: trimmedMessage,
      sender: "user",
    };

    const typingMessage: Message = {
      id: "typing",
      text: "eStampMo Assistant is typing...",
      sender: "bot",
      isTyping: true,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      typingMessage,
    ]);

    setInput("");

    try {
      //const { reply } = await sendChatMessage(trimmedMessage);

      setMessages((prev) => {
        const filtered = prev.filter(
          (message) => message.id !== "typing",
        );

        return [
          ...filtered,
          {
            id: `${Date.now()}-bot`,
            text: "",
            sender: "bot",
          },
        ];
      });
    } catch (error) {
      console.error("eStampMo Assistant error:", error);

      setMessages((prev) => {
        const filtered = prev.filter(
          (message) => message.id !== "typing",
        );

        return [
          ...filtered,
          {
            id: `${Date.now()}-error`,
            text: "Sorry, I couldn't connect to eStampMo Assistant. Please try again.",
            sender: "bot",
          },
        ];
      });
    }
  };

  return (
    <FullScreenWrapper
      title="eStampMo Assistant"
      headerContent={<AiHeader />}
      horizontalPadding={0}
      paddingTop={0}
      paddingBottom={0}
      gap={0}
      useScrollView={false}
      contentStyle={styles.wrapperContent}
    >
      <KeyboardAvoidingView
        style={[
          styles.keyboardContainer,
          Platform.OS === "android" && {
            paddingBottom: keyboardOffset - 185,
          },
        ]}
        behavior={Platform.OS === "ios" ? "padding" : behaviour}
      >
        <View style={styles.chatContainer}>
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <AiMessage item={item} />}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.messageContent}
          />

            <ChatInput
              input={input}
              setInput={setInput}
              sendMessage={sendMessage}
            />
        </View>
      </KeyboardAvoidingView>
    </FullScreenWrapper>
  );
}

const styles = StyleSheet.create({
  wrapperContent: {
    flex: 1,
    minHeight: 0,
  },
  keyboardContainer: {
    flex: 1,
    minHeight: 0,
  },
  chatContainer: {
    flex: 1,
    minHeight: 0,
  },
  messageContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  }
});