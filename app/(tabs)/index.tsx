import { ScrollView, Text, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/use-auth";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, isAuthenticated, loading } = useAuth();
  const { data: jobs, isLoading: jobsLoading } = trpc.user.getJobs.useQuery(
    { status: undefined },
    { enabled: isAuthenticated }
  );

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
        <View className="gap-6 w-full">
          <View className="items-center gap-2">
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
        </View>
      </ScreenContainer>
    );
  }

  const activeJobs = jobs?.filter((j) => j.status !== "completed" && j.status !== "cancelled") || [];
  const completedJobs = jobs?.filter((j) => j.status === "completed") || [];

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Welcome, {user?.name || "User"}!
            </Text>
            <Text className="text-sm text-muted">
              Get repairs done quickly and affordably
            </Text>
          </View>

          {/* Quick Action */}
          <TouchableOpacity
            onPress={() => router.push("/(tabs)")}
            className="bg-primary rounded-2xl p-6 active:opacity-80"
          >
            <View className="gap-2">
              <Text className="text-lg font-bold text-background">Post a Repair Request</Text>
              <Text className="text-sm text-background opacity-90">
                Describe your issue and get matched with technicians
              </Text>
            </View>
          </TouchableOpacity>

          {/* Active Jobs */}
          {activeJobs.length > 0 && (
            <View className="gap-3">
              <Text className="text-lg font-bold text-foreground">Active Repairs</Text>
              {activeJobs.slice(0, 3).map((job) => (
                <TouchableOpacity
                  key={job.id}
                  onPress={() => router.push("/(tabs)")}
                  className="bg-surface border border-border rounded-xl p-4 active:opacity-80"
                >
                  <View className="gap-2">
                    <View className="flex-row justify-between items-center">
                      <Text className="text-base font-semibold text-foreground flex-1">
                        Repair #{job.id}
                      </Text>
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
                    {job.quotedPrice && (
                      <Text className="text-sm text-muted">
                        Quoted: ${parseFloat(job.quotedPrice as any).toFixed(2)}
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
              {activeJobs.length > 3 && (
                <TouchableOpacity
                  onPress={() => router.push("/(tabs)")}
                  className="py-2"
                >
                  <Text className="text-primary font-semibold text-center">
                    View all {activeJobs.length} active repairs
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* Completed Jobs */}
          {completedJobs.length > 0 && (
            <View className="gap-3">
              <Text className="text-lg font-bold text-foreground">Completed Repairs</Text>
              <Text className="text-sm text-muted">
                You've completed {completedJobs.length} repairs
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/(tabs)")}
                className="border border-border rounded-xl p-4 active:opacity-80"
              >
                <Text className="text-primary font-semibold text-center">
                  View repair history
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Empty State */}
          {activeJobs.length === 0 && completedJobs.length === 0 && (
            <View className="bg-surface rounded-2xl p-6 items-center gap-3">
              <Text className="text-lg font-semibold text-foreground text-center">
                No repairs yet
              </Text>
              <Text className="text-sm text-muted text-center">
                Post your first repair request to get started
              </Text>
            </View>
          )}

          {/* Help Section */}
          <View className="bg-surface rounded-2xl p-4 gap-3">
            <Text className="text-base font-semibold text-foreground">Need Help?</Text>
            <TouchableOpacity className="py-2 active:opacity-80">
              <Text className="text-primary font-medium">How it works</Text>
            </TouchableOpacity>
            <TouchableOpacity className="py-2 active:opacity-80">
              <Text className="text-primary font-medium">Contact support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
