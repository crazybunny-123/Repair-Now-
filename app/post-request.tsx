import { ScrollView, Text, View, TouchableOpacity, TextInput, ActivityIndicator } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";

const CATEGORIES = [
  "Appliances",
  "Electronics",
  "Furniture",
  "Plumbing",
  "Electrical",
  "HVAC",
  "Other",
];

export default function PostRequestScreen() {
  const router = useRouter();
  const colors = useColors();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");

  const createRequestMutation = trpc.user.createRepairRequest.useMutation({
    onSuccess: () => {
      router.back();
    },
  });

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  const handleSubmit = async () => {
    try {
      await createRequestMutation.mutateAsync({
        category,
        title,
        description,
        address,
        budgetMin: budgetMin ? parseFloat(budgetMin) : undefined,
        budgetMax: budgetMax ? parseFloat(budgetMax) : undefined,
      });
    } catch (error) {
      console.error("Error creating repair request:", error);
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return category.length > 0;
      case 2:
        return title.length > 0 && description.length > 0;
      case 3:
        return address.length > 0;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Post a Repair</Text>
            <Text className="text-sm text-muted">Step {step} of 4</Text>
          </View>

          {/* Progress Bar */}
          <View className="h-2 bg-border rounded-full overflow-hidden">
            <View
              className="h-full bg-primary"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </View>

          {/* Step 1: Category */}
          {step === 1 && (
            <View className="gap-4">
              <Text className="text-lg font-semibold text-foreground">
                What needs repair?
              </Text>
              <View className="gap-2">
                {CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setCategory(cat)}
                    className={`p-4 rounded-xl border-2 ${
                      category === cat
                        ? "border-primary bg-primary bg-opacity-10"
                        : "border-border"
                    } active:opacity-80`}
                  >
                    <Text
                      className={`font-semibold ${
                        category === cat ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Step 2: Description */}
          {step === 2 && (
            <View className="gap-4">
              <Text className="text-lg font-semibold text-foreground">
                Describe the issue
              </Text>
              <TextInput
                placeholder="Title of repair (e.g., Washing machine not spinning)"
                placeholderTextColor={colors.muted}
                value={title}
                onChangeText={setTitle}
                className="bg-surface border border-border rounded-xl p-4 text-foreground"
                style={{ minHeight: 50 }}
              />
              <TextInput
                placeholder="Detailed description of the problem..."
                placeholderTextColor={colors.muted}
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={5}
                className="bg-surface border border-border rounded-xl p-4 text-foreground"
                style={{ minHeight: 120 }}
              />
            </View>
          )}

          {/* Step 3: Location */}
          {step === 3 && (
            <View className="gap-4">
              <Text className="text-lg font-semibold text-foreground">
                Where is the item?
              </Text>
              <TextInput
                placeholder="Enter your address"
                placeholderTextColor={colors.muted}
                value={address}
                onChangeText={setAddress}
                className="bg-surface border border-border rounded-xl p-4 text-foreground"
                style={{ minHeight: 50 }}
              />
              <View className="bg-surface rounded-xl p-4 gap-2">
                <Text className="text-sm font-semibold text-foreground">
                  Location services
                </Text>
                <Text className="text-sm text-muted">
                  Enable location to help technicians find you faster
                </Text>
                <TouchableOpacity className="mt-2 py-2 px-4 bg-primary rounded-lg active:opacity-80">
                  <Text className="text-background font-semibold text-center">
                    Use current location
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Step 4: Budget */}
          {step === 4 && (
            <View className="gap-4">
              <Text className="text-lg font-semibold text-foreground">
                What's your budget?
              </Text>
              <Text className="text-sm text-muted">
                This helps technicians provide accurate quotes
              </Text>
              <View className="gap-3">
                <View className="gap-2">
                  <Text className="text-sm font-semibold text-foreground">
                    Minimum budget
                  </Text>
                  <TextInput
                    placeholder="$"
                    placeholderTextColor={colors.muted}
                    value={budgetMin}
                    onChangeText={setBudgetMin}
                    keyboardType="decimal-pad"
                    className="bg-surface border border-border rounded-xl p-4 text-foreground"
                    style={{ minHeight: 50 }}
                  />
                </View>
                <View className="gap-2">
                  <Text className="text-sm font-semibold text-foreground">
                    Maximum budget
                  </Text>
                  <TextInput
                    placeholder="$"
                    placeholderTextColor={colors.muted}
                    value={budgetMax}
                    onChangeText={setBudgetMax}
                    keyboardType="decimal-pad"
                    className="bg-surface border border-border rounded-xl p-4 text-foreground"
                    style={{ minHeight: 50 }}
                  />
                </View>
              </View>
              <View className="bg-success bg-opacity-10 rounded-xl p-4 gap-2 mt-4">
                <Text className="text-sm font-semibold text-success">
                  Summary
                </Text>
                <Text className="text-sm text-foreground">
                  Category: {category}
                </Text>
                <Text className="text-sm text-foreground">Title: {title}</Text>
                {budgetMin && budgetMax && (
                  <Text className="text-sm text-foreground">
                    Budget: ${budgetMin} - ${budgetMax}
                  </Text>
                )}
              </View>
            </View>
          )}

          {/* Navigation Buttons */}
          <View className="gap-3 mt-6">
            {step === 4 ? (
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={createRequestMutation.isPending}
                className="bg-primary px-6 py-4 rounded-full active:opacity-80 disabled:opacity-50"
              >
                {createRequestMutation.isPending ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-background font-semibold text-center text-base">
                    Post Repair Request
                  </Text>
                )}
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleNext}
                disabled={!isStepValid()}
                className="bg-primary px-6 py-4 rounded-full active:opacity-80 disabled:opacity-50"
              >
                <Text className="text-background font-semibold text-center text-base">
                  Next
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={handleBack}
              className="border-2 border-primary px-6 py-4 rounded-full active:opacity-80"
            >
              <Text className="text-primary font-semibold text-center text-base">
                {step === 1 ? "Cancel" : "Back"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
