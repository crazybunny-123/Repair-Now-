import { View, Text, ScrollView, TouchableOpacity, TextInput, FlatList } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import Animated, { FadeIn } from "react-native-reanimated";

const CONVERSATIONS = [
  {
    id: 1,
    name: "John Smith",
    specialty: "Appliances",
    lastMessage: "I'll be there in 10 minutes",
    timestamp: "2 min ago",
    unread: 2,
    online: true,
    avatar: "👨‍🔧",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    specialty: "Electronics",
    lastMessage: "The issue has been resolved",
    timestamp: "1 hour ago",
    unread: 0,
    online: false,
    avatar: "👩‍🔧",
  },
  {
    id: 3,
    name: "Mike Davis",
    specialty: "Plumbing",
    lastMessage: "Can you send me a photo of the issue?",
    timestamp: "3 hours ago",
    unread: 0,
    online: true,
    avatar: "👨‍🔧",
  },
];

const MESSAGES = [
  { id: 1, sender: "technician", text: "Hi! I received your repair request", time: "10:30 AM" },
  { id: 2, sender: "user", text: "Great! When can you come?", time: "10:32 AM" },
  { id: 3, sender: "technician", text: "I can be there in 30 minutes", time: "10:33 AM" },
  { id: 4, sender: "user", text: "Perfect! See you soon", time: "10:34 AM" },
  { id: 5, sender: "technician", text: "I'll be there in 10 minutes", time: "10:58 AM" },
];

export default function MessagingScreen() {
  const colors = useColors();
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState("");

  if (selectedConversation !== null) {
    const conversation = CONVERSATIONS.find((c) => c.id === selectedConversation);

    return (
      <ScreenContainer className="p-4">
        <View className="flex-1 gap-4">
          {/* Header */}
          <View className="flex-row items-center justify-between">
            <TouchableOpacity onPress={() => setSelectedConversation(null)}>
              <Text className="text-primary font-semibold">← Back</Text>
            </TouchableOpacity>
            <View className="flex-row items-center gap-2">
              <View className="w-10 h-10 rounded-full bg-primary items-center justify-center">
                <Text className="text-lg">{conversation?.avatar}</Text>
              </View>
              <View>
                <Text className="text-base font-bold text-foreground">{conversation?.name}</Text>
                <Text className="text-xs text-muted">
                  {conversation?.online ? "Online" : "Offline"}
                </Text>
              </View>
            </View>
            <TouchableOpacity className="active:opacity-80">
              <Text className="text-2xl">📞</Text>
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView className="flex-1 gap-3">
            {MESSAGES.map((msg) => (
              <Animated.View
                key={msg.id}
                entering={FadeIn}
                className={`flex-row ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <View
                  className={`max-w-xs rounded-2xl p-3 ${
                    msg.sender === "user"
                      ? "bg-primary rounded-br-none"
                      : "bg-surface rounded-bl-none border border-border"
                  }`}
                >
                  <Text
                    className={`text-sm ${
                      msg.sender === "user" ? "text-background" : "text-foreground"
                    }`}
                  >
                    {msg.text}
                  </Text>
                  <Text
                    className={`text-xs mt-1 ${
                      msg.sender === "user"
                        ? "text-background opacity-70"
                        : "text-muted"
                    }`}
                  >
                    {msg.time}
                  </Text>
                </View>
              </Animated.View>
            ))}
          </ScrollView>

          {/* Input */}
          <View className="flex-row gap-2 items-center">
            <TextInput
              placeholder="Type a message..."
              placeholderTextColor={colors.muted}
              value={messageInput}
              onChangeText={setMessageInput}
              className="flex-1 bg-surface border border-border rounded-full px-4 py-3 text-foreground"
            />
            <TouchableOpacity className="bg-primary rounded-full p-3 active:opacity-80">
              <Text className="text-background font-bold">→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Animated.View entering={FadeIn} className="gap-4">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Messages</Text>
            <Text className="text-sm text-muted">Chat with technicians</Text>
          </View>

          {/* Search */}
          <View className="bg-surface border border-border rounded-full px-4 py-3 flex-row items-center gap-2">
            <Text className="text-lg">🔍</Text>
            <TextInput
              placeholder="Search conversations..."
              placeholderTextColor={colors.muted}
              className="flex-1 text-foreground"
            />
          </View>

          {/* Conversations */}
          <View className="gap-2">
            {CONVERSATIONS.map((conv, index) => (
              <Animated.View key={conv.id} entering={FadeIn.delay(index * 50)}>
                <TouchableOpacity
                  onPress={() => setSelectedConversation(conv.id)}
                  className="bg-surface rounded-xl p-3 flex-row items-center justify-between border border-border active:opacity-80"
                >
                  <View className="flex-row items-center gap-3 flex-1">
                    <View className="relative">
                      <View className="w-12 h-12 rounded-full bg-primary items-center justify-center">
                        <Text className="text-lg">{conv.avatar}</Text>
                      </View>
                      {conv.online && (
                        <View className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-surface" />
                      )}
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">
                        {conv.name}
                      </Text>
                      <Text className="text-xs text-muted line-clamp-1">
                        {conv.lastMessage}
                      </Text>
                    </View>
                  </View>
                  <View className="items-end gap-1">
                    <Text className="text-xs text-muted">{conv.timestamp}</Text>
                    {conv.unread > 0 && (
                      <View className="bg-primary rounded-full w-5 h-5 items-center justify-center">
                        <Text className="text-xs font-bold text-background">
                          {conv.unread}
                        </Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}
