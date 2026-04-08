import { ScrollView, Text, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";

const STATUS_STEPS = [
  { id: "accepted", label: "Accepted", icon: "✓" },
  { id: "in_progress", label: "In Progress", icon: "⚙" },
  { id: "completed", label: "Completed", icon: "✓" },
];

export default function JobTrackingScreen() {
  const router = useRouter();
  const colors = useColors();
  const { jobId } = useLocalSearchParams();

  const { data: job, isLoading } = trpc.user.getJobDetails.useQuery(
    { jobId: parseInt(jobId as string) },
    { enabled: !!jobId }
  );

  if (isLoading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </ScreenContainer>
    );
  }

  if (!job) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-foreground">Job not found</Text>
      </ScreenContainer>
    );
  }

  const currentStepIndex = STATUS_STEPS.findIndex((s) => s.id === job.status);

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-primary font-semibold">← Back</Text>
            </TouchableOpacity>
            <Text className="text-3xl font-bold text-foreground">Repair #{job.id}</Text>
          </View>

          {/* Status Timeline */}
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">Progress</Text>
            <View className="gap-3">
              {STATUS_STEPS.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;

                return (
                  <View key={step.id} className="gap-2">
                    <View className="flex-row items-center gap-3">
                      <View
                        className={`w-10 h-10 rounded-full items-center justify-center ${
                          isCompleted ? "bg-success" : "bg-border"
                        }`}
                      >
                        <Text
                          className={`text-lg font-bold ${
                            isCompleted ? "text-background" : "text-muted"
                          }`}
                        >
                          {step.icon}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <Text
                          className={`font-semibold ${
                            isCurrent ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {step.label}
                        </Text>
                        {isCurrent && (
                          <Text className="text-sm text-muted">Current status</Text>
                        )}
                      </View>
                    </View>
                    {index < STATUS_STEPS.length - 1 && (
                      <View
                        className={`ml-5 h-8 w-1 ${
                          isCompleted ? "bg-success" : "bg-border"
                        }`}
                      />
                    )}
                  </View>
                );
              })}
            </View>
          </View>

          {/* Repair Details */}
          <View className="bg-surface rounded-2xl p-4 gap-3">
            <Text className="text-lg font-semibold text-foreground">Details</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Quoted Price</Text>
                <Text className="text-sm font-semibold text-foreground">
                  ${job.quotedPrice ? parseFloat(job.quotedPrice as any).toFixed(2) : "TBD"}
                </Text>
              </View>
              {job.finalPrice && (
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted">Final Price</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    ${parseFloat(job.finalPrice as any).toFixed(2)}
                  </Text>
                </View>
              )}
              {job.estimatedStartTime && (
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted">Estimated Start</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {new Date(job.estimatedStartTime).toLocaleDateString()}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Technician Notes */}
          {job.technicianNotes && (
            <View className="bg-surface rounded-2xl p-4 gap-3">
              <Text className="text-lg font-semibold text-foreground">
                Technician Notes
              </Text>
              <Text className="text-sm text-foreground">{job.technicianNotes}</Text>
            </View>
          )}

          {/* Actions */}
          {job.status === "completed" && (
            <View className="gap-3">
              <TouchableOpacity className="bg-primary px-6 py-4 rounded-full active:opacity-80">
                <Text className="text-background font-semibold text-center">
                  Leave a Review
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-success bg-opacity-10 px-6 py-4 rounded-full active:opacity-80">
                <Text className="text-success font-semibold text-center">
                  Pay Now
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {job.status === "in_progress" && (
            <View className="gap-3">
              <TouchableOpacity className="bg-primary px-6 py-4 rounded-full active:opacity-80">
                <Text className="text-background font-semibold text-center">
                  Message Technician
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="border-2 border-primary px-6 py-4 rounded-full active:opacity-80">
                <Text className="text-primary font-semibold text-center">
                  Track Location
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
