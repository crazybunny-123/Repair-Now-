import { ScrollView, Text, View, TouchableOpacity, TextInput, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";

const RATING_CATEGORIES = [
  { key: "professionalism", label: "Professionalism" },
  { key: "punctuality", label: "Punctuality" },
  { key: "workQuality", label: "Work Quality" },
  { key: "communication", label: "Communication" },
];

export default function RatingScreen() {
  const router = useRouter();
  const colors = useColors();
  const { jobId } = useLocalSearchParams();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [categoryRatings, setCategoryRatings] = useState({
    professionalism: 0,
    punctuality: 0,
    workQuality: 0,
    communication: 0,
  });

  const { data: job } = trpc.user.getJobDetails.useQuery(
    { jobId: parseInt(jobId as string) },
    { enabled: !!jobId }
  );

  const submitRatingMutation = trpc.rating.submitRating.useMutation({
    onSuccess: () => {
      router.push("/(tabs)");
    },
  });

  if (!job) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-foreground">Job not found</Text>
      </ScreenContainer>
    );
  }

  const handleSubmitRating = async () => {
    try {
      await submitRatingMutation.mutateAsync({
        jobId: job.id,
        rating,
        review,
        professionalism: categoryRatings.professionalism,
        punctuality: categoryRatings.punctuality,
        workQuality: categoryRatings.workQuality,
        communication: categoryRatings.communication,
      });
    } catch (error) {
      console.error("Rating error:", error);
    }
  };

  const renderStars = (currentRating: number, onPress: (r: number) => void) => {
    return (
      <View className="flex-row gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => onPress(star)}>
            <Text className="text-4xl">
              {star <= currentRating ? "⭐" : "☆"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-primary font-semibold">← Back</Text>
            </TouchableOpacity>
            <Text className="text-3xl font-bold text-foreground">Rate Your Experience</Text>
            <Text className="text-sm text-muted">Help us improve our service</Text>
          </View>

          {/* Overall Rating */}
          <View className="bg-surface rounded-2xl p-6 gap-4">
            <Text className="text-lg font-semibold text-foreground">
              How would you rate this repair?
            </Text>
            {renderStars(rating, setRating)}
            {rating > 0 && (
              <Text className="text-sm text-muted">
                {rating === 1 && "Poor"}
                {rating === 2 && "Fair"}
                {rating === 3 && "Good"}
                {rating === 4 && "Very Good"}
                {rating === 5 && "Excellent"}
              </Text>
            )}
          </View>

          {/* Category Ratings */}
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">
              Rate specific aspects
            </Text>
            {RATING_CATEGORIES.map((category) => (
              <View key={category.key} className="bg-surface rounded-2xl p-4 gap-3">
                <View className="flex-row justify-between items-center">
                  <Text className="text-sm font-semibold text-foreground">
                    {category.label}
                  </Text>
                  {categoryRatings[category.key as keyof typeof categoryRatings] > 0 && (
                    <Text className="text-sm text-muted">
                      {categoryRatings[category.key as keyof typeof categoryRatings]}/5
                    </Text>
                  )}
                </View>
                {renderStars(
                  categoryRatings[category.key as keyof typeof categoryRatings],
                  (value) =>
                    setCategoryRatings({
                      ...categoryRatings,
                      [category.key]: value,
                    })
                )}
              </View>
            ))}
          </View>

          {/* Review Text */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">
              Tell us more (optional)
            </Text>
            <TextInput
              placeholder="Share your experience with this technician..."
              placeholderTextColor={colors.muted}
              value={review}
              onChangeText={setReview}
              multiline
              numberOfLines={5}
              className="bg-surface border border-border rounded-xl p-4 text-foreground"
              style={{ minHeight: 120 }}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmitRating}
            disabled={rating === 0 || submitRatingMutation.isPending}
            className="bg-primary px-6 py-4 rounded-full active:opacity-80 disabled:opacity-50"
          >
            {submitRatingMutation.isPending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-background font-semibold text-center text-base">
                Submit Review
              </Text>
            )}
          </TouchableOpacity>

          {/* Skip Button */}
          <TouchableOpacity
            onPress={() => router.push("/(tabs)")}
            className="border-2 border-border px-6 py-4 rounded-full active:opacity-80"
          >
            <Text className="text-foreground font-semibold text-center">
              Skip for now
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
