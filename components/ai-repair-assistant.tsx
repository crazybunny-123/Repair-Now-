import { View, Text, TouchableOpacity, ScrollView, TextInput, ActivityIndicator } from "react-native";
import { useState } from "react";
import { useColors } from "@/hooks/use-colors";
import Animated, { FadeIn } from "react-native-reanimated";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function AIRepairAssistant() {
  const colors = useColors();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: "Hi! I'm your repair assistant. Describe your issue and I'll help you find the right technician.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: `I understand you're experiencing an issue with "${input}". Based on your description, I'd recommend looking for technicians specialized in this category. Would you like me to suggest some?`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <View className="flex-1 bg-background rounded-2xl overflow-hidden border border-border">
      {/* Chat Messages */}
      <ScrollView className="flex-1 p-4 gap-3">
        {messages.map((message) => (
          <Animated.View
            key={message.id}
            entering={FadeIn}
            className={`flex-row ${message.type === "user" ? "justify-end" : "justify-start"}`}
          >
            <View
              className={`max-w-xs rounded-2xl p-3 ${
                message.type === "user"
                  ? "bg-primary rounded-br-none"
                  : "bg-surface rounded-bl-none border border-border"
              }`}
            >
              <Text
                className={`text-sm ${
                  message.type === "user" ? "text-background" : "text-foreground"
                }`}
              >
                {message.content}
              </Text>
              <Text
                className={`text-xs mt-1 ${
                  message.type === "user" ? "text-background opacity-70" : "text-muted"
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </View>
          </Animated.View>
        ))}
        {loading && (
          <View className="flex-row justify-start">
            <View className="bg-surface rounded-2xl rounded-bl-none p-3 border border-border">
              <ActivityIndicator size="small" color={colors.primary} />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <View className="border-t border-border p-3 gap-2">
        <View className="flex-row gap-2 items-center">
          <TextInput
            placeholder="Describe your repair issue..."
            placeholderTextColor={colors.muted}
            value={input}
            onChangeText={setInput}
            className="flex-1 bg-surface border border-border rounded-full px-4 py-2 text-foreground"
          />
          <TouchableOpacity
            onPress={handleSendMessage}
            disabled={!input.trim() || loading}
            className="bg-primary rounded-full p-3 active:opacity-80 disabled:opacity-50"
          >
            <Text className="text-background font-bold">→</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Suggestions */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-2">
          {["Washing Machine", "Plumbing", "Electrical", "Furniture"].map((suggestion) => (
            <TouchableOpacity
              key={suggestion}
              onPress={() => setInput(suggestion)}
              className="bg-surface border border-border rounded-full px-3 py-2 active:opacity-80"
            >
              <Text className="text-xs font-semibold text-foreground">{suggestion}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
