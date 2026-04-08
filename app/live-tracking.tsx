import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import Animated, { FadeIn } from "react-native-reanimated";

export default function LiveTrackingScreen() {
  const colors = useColors();
  const [eta, setEta] = useState("12 min");
  const [technicianLocation, setTechnicianLocation] = useState({
    lat: 40.7128,
    lng: -74.006,
  });
  const [userLocation, setUserLocation] = useState({
    lat: 40.758,
    lng: -73.9855,
  });

  useEffect(() => {
    // Simulate technician moving
    const interval = setInterval(() => {
      setTechnicianLocation((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-4">
          {/* Header */}
          <View className="gap-2">
            <TouchableOpacity>
              <Text className="text-primary font-semibold">← Back</Text>
            </TouchableOpacity>
            <Text className="text-3xl font-bold text-foreground">Live Tracking</Text>
          </View>

          {/* Map Placeholder */}
          <Animated.View entering={FadeIn} className="bg-surface rounded-2xl p-6 h-64 items-center justify-center border border-border">
            <View className="gap-4 items-center">
              <Text className="text-5xl">🗺️</Text>
              <Text className="text-sm text-muted text-center">
                Live map integration would display here with real-time technician location
              </Text>
              <View className="flex-row gap-2 items-center">
                <View className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <Text className="text-xs text-muted">Technician location updating...</Text>
              </View>
            </View>
          </Animated.View>

          {/* ETA Card */}
          <Animated.View entering={FadeIn.delay(100)} className="bg-primary rounded-2xl p-6 gap-3">
            <View className="gap-1">
              <Text className="text-sm text-background opacity-80">Estimated Arrival</Text>
              <Text className="text-4xl font-bold text-background">{eta}</Text>
            </View>
            <View className="h-1 bg-background opacity-30 rounded-full overflow-hidden">
              <View className="h-full w-2/3 bg-background rounded-full" />
            </View>
            <Text className="text-xs text-background opacity-70">
              Technician is 2.3 km away and moving towards you
            </Text>
          </Animated.View>

          {/* Technician Info */}
          <Animated.View entering={FadeIn.delay(200)} className="bg-surface rounded-2xl p-4 gap-3 border border-border">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3 flex-1">
                <View className="w-12 h-12 rounded-full bg-primary items-center justify-center">
                  <Text className="text-2xl">👨‍🔧</Text>
                </View>
                <View>
                  <Text className="text-base font-bold text-foreground">John Smith</Text>
                  <Text className="text-xs text-muted">⭐ 4.9 • 500+ repairs</Text>
                </View>
              </View>
              <TouchableOpacity className="active:opacity-80">
                <Text className="text-2xl">📞</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Route Details */}
          <Animated.View entering={FadeIn.delay(300)} className="gap-3">
            <Text className="text-lg font-bold text-foreground">Route Details</Text>
            <View className="bg-surface rounded-2xl p-4 gap-3 border border-border">
              <View className="flex-row gap-3">
                <View className="gap-2">
                  <View className="w-3 h-3 rounded-full bg-primary" />
                  <View className="w-1 h-12 bg-border" />
                  <View className="w-3 h-3 rounded-full bg-success" />
                </View>
                <View className="flex-1 gap-6">
                  <View className="gap-1">
                    <Text className="text-xs text-muted">Current Location</Text>
                    <Text className="text-sm font-semibold text-foreground">
                      123 Main Street, New York
                    </Text>
                  </View>
                  <View className="gap-1">
                    <Text className="text-xs text-muted">Your Location</Text>
                    <Text className="text-sm font-semibold text-foreground">
                      456 Park Avenue, New York
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Status Updates */}
          <Animated.View entering={FadeIn.delay(400)} className="gap-3">
            <Text className="text-lg font-bold text-foreground">Status Updates</Text>
            <View className="gap-2">
              {[
                { time: "12:45 PM", status: "Technician accepted your job", icon: "✓" },
                { time: "12:50 PM", status: "Started heading to your location", icon: "🚗" },
                { time: "12:58 PM", status: "5 minutes away", icon: "📍" },
              ].map((update, i) => (
                <View key={i} className="bg-surface rounded-xl p-3 flex-row gap-3 border border-border">
                  <Text className="text-lg">{update.icon}</Text>
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-foreground">
                      {update.status}
                    </Text>
                    <Text className="text-xs text-muted">{update.time}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Action Buttons */}
          <View className="gap-2 mt-4">
            <TouchableOpacity className="bg-primary rounded-full py-4 active:opacity-80">
              <Text className="text-background font-semibold text-center">
                Message Technician
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="border-2 border-error rounded-full py-4 active:opacity-80">
              <Text className="text-error font-semibold text-center">
                Cancel Job
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
