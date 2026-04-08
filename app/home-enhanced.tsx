import { ScrollView, Text, View, TouchableOpacity, ActivityIndicator, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/use-auth";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import Animated, { FadeIn, SlideInDown } from "react-native-reanimated";

function SkeletonLoader() {
  return (
    <View className="gap-3">
      {[1, 2, 3].map((i) => (
        <View key={i} className="bg-surface rounded-xl p-4 h-24 opacity-50" />
      ))}
    </View>
  );
}

function StatsCard({ icon, label, value, trend }: any) {
  return (
    <Animated.View entering={FadeIn.delay(200)} className="bg-surface rounded-xl p-4 flex-1">
      <View className="gap-2">
        <View className="flex-row justify-between items-center">
          <Text className="text-2xl">{icon}</Text>
          {trend && (
            <Text className={`text-xs font-semibold ${trend > 0 ? "text-success" : "text-error"}`}>
              {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
            </Text>
          )}
        </View>
        <Text className="text-xs text-muted">{label}</Text>
        <Text className="text-xl font-bold text-foreground">{value}</Text>
      </View>
    </Animated.View>
  );
}

export default function HomeEnhancedScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, isAuthenticated, loading } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const { data: jobs, isLoading: jobsLoading, refetch } = trpc.user.getJobs.useQuery(
    { status: undefined },
    { enabled: isAuthenticated }
  );

  // const { data: userStats } = trpc.analytics.getUserStats.useQuery(
  //   undefined,
  //   { enabled: isAuthenticated }
  // );
  const userStats = { activeJobs: 2, completedJobs: 5, totalSpent: 450 };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </ScreenContainer>
    );
  }

  if (!isAuthenticated) {
    return (
      <ScreenContainer className="justify-center items-center p-6">
        <Animated.View entering={FadeIn} className="gap-6 w-full">
          <View className="items-center gap-2">
            <Text className="text-5xl">🔧</Text>
            <Text className="text-4xl font-bold text-foreground">RepairConnect</Text>
            <Text className="text-base text-muted text-center">
              Get your items fixed by trusted technicians
            </Text>
          </View>

          <View className="gap-4">
            <TouchableOpacity
              onPress={() => router.push("/(tabs)")}
              className="bg-primary px-6 py-4 rounded-full active:opacity-80"
            >
              <Text className="text-background font-semibold text-center text-base">
                Sign In
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/(tabs)")}
              className="border-2 border-primary px-6 py-4 rounded-full active:opacity-80"
            >
              <Text className="text-primary font-semibold text-center text-base">
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScreenContainer>
    );
  }

  const activeJobs = jobs?.filter((j) => j.status !== "completed" && j.status !== "cancelled") || [];
  const completedJobs = jobs?.filter((j) => j.status === "completed") || [];

  return (
    <ScreenContainer className="p-4">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Animated.View entering={FadeIn} className="gap-6">
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Welcome back, {user?.name?.split(" ")[0]}! 👋
            </Text>
            <Text className="text-sm text-muted">
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
            </Text>
          </View>

          {userStats && (
            <View className="gap-3">
              <View className="flex-row gap-3">
                <StatsCard icon="🔧" label="Active" value={userStats.activeJobs} trend={5} />
                <StatsCard icon="✅" label="Completed" value={userStats.completedJobs} trend={12} />
              </View>
              <View className="flex-row gap-3">
                <StatsCard
                  icon="💰"
                  label="Total Spent"
                  value={`$${userStats.totalSpent.toFixed(0)}`}
                  trend={-3}
                />
                <StatsCard icon="⭐" label="Avg Rating" value="4.8" trend={2} />
              </View>
            </View>
          )}

          <Animated.View entering={SlideInDown.delay(300)}>
            <TouchableOpacity
              onPress={() => router.push("/(tabs)")}
              className="bg-primary rounded-2xl p-6 active:opacity-80"
            >
              <View className="gap-2">
                <Text className="text-lg font-bold text-background">Post a Repair Request</Text>
                <Text className="text-sm text-background opacity-90">
                  Get matched with verified technicians instantly
                </Text>
              </View>
            </TouchableOpacity>
          </Animated.View>

          {jobsLoading ? (
            <SkeletonLoader />
          ) : activeJobs.length > 0 ? (
            <Animated.View entering={FadeIn.delay(400)} className="gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-bold text-foreground">Active Repairs</Text>
                <TouchableOpacity className="active:opacity-80">
                  <Text className="text-primary font-semibold text-sm">See all</Text>
                </TouchableOpacity>
              </View>

              {activeJobs.slice(0, 2).map((job, index) => (
                <Animated.View key={job.id} entering={FadeIn.delay(400 + index * 100)}>
                  <TouchableOpacity
                    onPress={() => router.push("/(tabs)")}
                    className="bg-surface border border-border rounded-xl p-4 active:opacity-80"
                  >
                    <View className="gap-3">
                      <View className="flex-row justify-between items-start">
                        <View className="flex-1">
                          <Text className="text-base font-semibold text-foreground">
                            Repair #{job.id}
                          </Text>
                          <Text className="text-xs text-muted mt-1">
                            General Repair
                          </Text>
                        </View>
                        <View
                          className={`px-3 py-1 rounded-full ${
                            job.status === "in_progress" ? "bg-warning" : "bg-primary"
                          }`}
                        >
                          <Text className="text-xs font-semibold text-background capitalize">
                            {(job.status || "pending").replace(/_/g, " ")}
                          </Text>
                        </View>
                      </View>

                      <View className="h-2 bg-border rounded-full overflow-hidden">
                        <View
                          className="h-full bg-primary"
                          style={{
                            width: job.status === "completed" ? "100%" : job.status === "in_progress" ? "66%" : "33%",
                          }}
                        />
                      </View>

                      {job.quotedPrice && (
                        <View className="flex-row justify-between items-center">
                          <Text className="text-sm text-muted">Quoted Price</Text>
                          <Text className="text-sm font-bold text-foreground">
                            ${parseFloat(job.quotedPrice as any).toFixed(2)}
                          </Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </Animated.View>
          ) : null}

          {completedJobs.length > 0 && (
            <Animated.View entering={FadeIn.delay(600)} className="bg-success bg-opacity-10 rounded-2xl p-4 gap-3">
              <View className="flex-row justify-between items-center">
                <View className="gap-1">
                  <Text className="text-lg font-bold text-success">🎉 Great job!</Text>
                  <Text className="text-sm text-foreground">
                    You've completed {completedJobs.length} repairs
                  </Text>
                </View>
                <TouchableOpacity className="active:opacity-80">
                  <Text className="text-success font-semibold">View</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          )}

          {activeJobs.length === 0 && completedJobs.length === 0 && (
            <Animated.View entering={FadeIn.delay(400)} className="bg-surface rounded-2xl p-8 items-center gap-3">
              <Text className="text-4xl">📋</Text>
              <Text className="text-lg font-semibold text-foreground text-center">
                No repairs yet
              </Text>
              <Text className="text-sm text-muted text-center">
                Post your first repair request to get started
              </Text>
            </Animated.View>
          )}

          <Animated.View entering={FadeIn.delay(700)} className="gap-3">
            <Text className="text-lg font-bold text-foreground">Top Rated Technicians</Text>
            <View className="gap-2">
              {[1, 2].map((i) => (
                <TouchableOpacity
                  key={i}
                  className="bg-surface rounded-xl p-4 flex-row items-center justify-between active:opacity-80"
                >
                  <View className="flex-row items-center gap-3 flex-1">
                    <View className="w-12 h-12 rounded-full bg-primary items-center justify-center">
                      <Text className="text-lg font-bold text-background">T{i}</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">
                        Technician {i}
                      </Text>
                      <Text className="text-xs text-muted">⭐ 4.{8 + i} • {5 + i * 2} repairs</Text>
                    </View>
                  </View>
                  <Text className="text-lg">›</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}
