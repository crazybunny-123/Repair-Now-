import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import Animated, { FadeIn } from "react-native-reanimated";

export default function AnalyticsDashboardScreen() {
  const [timeRange, setTimeRange] = React.useState("month");

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Animated.View entering={FadeIn} className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Analytics</Text>
            <Text className="text-sm text-muted">Track your repair spending and trends</Text>
          </View>

          {/* Time Range Selector */}
          <View className="flex-row gap-2">
            {["week", "month", "year"].map((range) => (
              <TouchableOpacity
                key={range}
                onPress={() => setTimeRange(range)}
                className={`flex-1 py-2 rounded-lg ${
                  timeRange === range ? "bg-primary" : "bg-surface border border-border"
                }`}
              >
                <Text
                  className={`text-xs font-semibold text-center capitalize ${
                    timeRange === range ? "text-background" : "text-foreground"
                  }`}
                >
                  {range}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Total Spending */}
          <Animated.View entering={FadeIn.delay(100)} className="bg-gradient-to-br from-primary to-orange-500 rounded-2xl p-6 gap-2">
            <Text className="text-sm text-background opacity-80">Total Spending</Text>
            <Text className="text-4xl font-bold text-background">$1,245.50</Text>
            <Text className="text-xs text-background opacity-70">↑ 12% from last month</Text>
          </Animated.View>

          {/* Key Metrics */}
          <Animated.View entering={FadeIn.delay(200)} className="gap-3">
            <Text className="text-lg font-bold text-foreground">Key Metrics</Text>
            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-2xl mb-2">🔧</Text>
                <Text className="text-xs text-muted">Total Repairs</Text>
                <Text className="text-2xl font-bold text-foreground">12</Text>
              </View>
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-2xl mb-2">⭐</Text>
                <Text className="text-xs text-muted">Avg Rating</Text>
                <Text className="text-2xl font-bold text-foreground">4.8</Text>
              </View>
            </View>
            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-2xl mb-2">💰</Text>
                <Text className="text-xs text-muted">Avg Cost</Text>
                <Text className="text-2xl font-bold text-foreground">$104</Text>
              </View>
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-2xl mb-2">⏱️</Text>
                <Text className="text-xs text-muted">Avg Duration</Text>
                <Text className="text-2xl font-bold text-foreground">3h 20m</Text>
              </View>
            </View>
          </Animated.View>

          {/* Spending by Category */}
          <Animated.View entering={FadeIn.delay(300)} className="gap-3">
            <Text className="text-lg font-bold text-foreground">Spending by Category</Text>
            {[
              { category: "Appliances", amount: 450, percentage: 36 },
              { category: "Electronics", amount: 380, percentage: 31 },
              { category: "Plumbing", amount: 280, percentage: 22 },
              { category: "Other", amount: 135, percentage: 11 },
            ].map((item) => (
              <View key={item.category} className="gap-2">
                <View className="flex-row justify-between items-center">
                  <Text className="text-sm font-semibold text-foreground">{item.category}</Text>
                  <View className="flex-row gap-2 items-center">
                    <Text className="text-sm font-bold text-foreground">${item.amount}</Text>
                    <Text className="text-xs text-muted">{item.percentage}%</Text>
                  </View>
                </View>
                <View className="h-2 bg-border rounded-full overflow-hidden">
                  <View
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </View>
              </View>
            ))}
          </Animated.View>

          {/* Recent Repairs */}
          <Animated.View entering={FadeIn.delay(400)} className="gap-3">
            <Text className="text-lg font-bold text-foreground">Recent Repairs</Text>
            {[
              { id: 1, title: "Washing Machine Repair", cost: 120, date: "Mar 15" },
              { id: 2, title: "Laptop Screen Replacement", cost: 85, date: "Mar 12" },
              { id: 3, title: "Pipe Leak Fix", cost: 95, date: "Mar 10" },
            ].map((repair) => (
              <View key={repair.id} className="bg-surface rounded-xl p-3 flex-row justify-between items-center border border-border">
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">{repair.title}</Text>
                  <Text className="text-xs text-muted">{repair.date}</Text>
                </View>
                <Text className="text-sm font-bold text-foreground">${repair.cost}</Text>
              </View>
            ))}
          </Animated.View>

          {/* Insights */}
          <Animated.View entering={FadeIn.delay(500)} className="bg-success bg-opacity-10 rounded-2xl p-4 gap-2 border border-success border-opacity-30">
            <Text className="text-sm font-bold text-success">💡 Insight</Text>
            <Text className="text-sm text-foreground">
              You've spent 15% less this month compared to last month. Keep up the good maintenance!
            </Text>
          </Animated.View>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}

import React from "react";
