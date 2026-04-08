import { ScrollView, Text, View, TouchableOpacity, TextInput, FlatList } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import Animated, { FadeIn } from "react-native-reanimated";

const TECHNICIANS = [
  {
    id: 1,
    name: "John Smith",
    specialty: "Appliances",
    rating: 4.9,
    reviews: 156,
    distance: 2.3,
    responseTime: "5 min",
    verified: true,
    badge: "Expert",
    hourlyRate: 45,
    completedJobs: 500,
    image: "👨‍🔧",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    specialty: "Electronics",
    rating: 4.8,
    reviews: 142,
    distance: 3.1,
    responseTime: "10 min",
    verified: true,
    badge: "Professional",
    hourlyRate: 50,
    completedJobs: 380,
    image: "👩‍🔧",
  },
  {
    id: 3,
    name: "Mike Davis",
    specialty: "Plumbing",
    rating: 4.7,
    reviews: 98,
    distance: 1.8,
    responseTime: "3 min",
    verified: true,
    badge: "Trusted",
    hourlyRate: 55,
    completedJobs: 250,
    image: "👨‍🔧",
  },
];

export default function TechnicianDiscoveryScreen() {
  const colors = useColors();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [sortBy, setSortBy] = useState("rating");

  const filteredTechnicians = TECHNICIANS.filter((tech) => {
    const matchesSearch = tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === "all" || tech.specialty === selectedFilter;
    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "distance") return a.distance - b.distance;
    if (sortBy === "price") return a.hourlyRate - b.hourlyRate;
    return 0;
  });

  const TechnicianCard = ({ tech }: any) => (
    <Animated.View entering={FadeIn}>
      <TouchableOpacity className="bg-surface rounded-2xl p-4 mb-3 active:opacity-80 border border-border">
        <View className="gap-3">
          {/* Header */}
          <View className="flex-row justify-between items-start">
            <View className="flex-row items-center gap-3 flex-1">
              <View className="w-14 h-14 rounded-full bg-primary items-center justify-center">
                <Text className="text-3xl">{tech.image}</Text>
              </View>
              <View className="flex-1">
                <View className="flex-row items-center gap-2">
                  <Text className="text-base font-bold text-foreground">{tech.name}</Text>
                  {tech.verified && <Text className="text-lg">✓</Text>}
                </View>
                <Text className="text-xs text-muted">{tech.specialty}</Text>
              </View>
            </View>
            <View className="bg-primary rounded-full px-2 py-1">
              <Text className="text-xs font-bold text-background">{tech.badge}</Text>
            </View>
          </View>

          {/* Rating and Stats */}
          <View className="flex-row justify-between gap-2">
            <View className="flex-1 gap-1">
              <View className="flex-row items-center gap-1">
                <Text className="text-lg">⭐</Text>
                <Text className="text-sm font-bold text-foreground">{tech.rating}</Text>
                <Text className="text-xs text-muted">({tech.reviews})</Text>
              </View>
              <Text className="text-xs text-muted">{tech.completedJobs} completed jobs</Text>
            </View>
            <View className="flex-1 gap-1">
              <View className="flex-row items-center gap-1">
                <Text className="text-sm">📍</Text>
                <Text className="text-sm font-semibold text-foreground">{tech.distance} km</Text>
              </View>
              <Text className="text-xs text-muted">Response: {tech.responseTime}</Text>
            </View>
            <View className="flex-1 gap-1">
              <View className="flex-row items-center gap-1">
                <Text className="text-sm">💰</Text>
                <Text className="text-sm font-semibold text-foreground">${tech.hourlyRate}/hr</Text>
              </View>
              <Text className="text-xs text-muted">Estimated</Text>
            </View>
          </View>

          {/* Portfolio Preview */}
          <View className="gap-2">
            <Text className="text-xs font-semibold text-foreground">Recent Work</Text>
            <View className="flex-row gap-2">
              {[1, 2, 3].map((i) => (
                <View
                  key={i}
                  className="flex-1 h-16 bg-border rounded-lg items-center justify-center"
                >
                  <Text className="text-2xl">📷</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Action Buttons */}
          <View className="flex-row gap-2">
            <TouchableOpacity className="flex-1 bg-primary rounded-lg py-2 active:opacity-80">
              <Text className="text-background font-semibold text-center text-sm">
                Hire Now
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 border border-primary rounded-lg py-2 active:opacity-80">
              <Text className="text-primary font-semibold text-center text-sm">
                View Profile
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-4">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Find Technicians</Text>
            <Text className="text-sm text-muted">Browse verified professionals</Text>
          </View>

          {/* Search */}
          <View className="flex-row gap-2 items-center">
            <View className="flex-1 bg-surface border border-border rounded-full px-4 py-3 flex-row items-center gap-2">
              <Text className="text-lg">🔍</Text>
              <TextInput
                placeholder="Search by name or specialty..."
                placeholderTextColor={colors.muted}
                value={searchQuery}
                onChangeText={setSearchQuery}
                className="flex-1 text-foreground"
              />
            </View>
          </View>

          {/* Filters */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-2">
            {["all", "Appliances", "Electronics", "Plumbing"].map((filter) => (
              <TouchableOpacity
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-full ${
                  selectedFilter === filter
                    ? "bg-primary"
                    : "bg-surface border border-border"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    selectedFilter === filter ? "text-background" : "text-foreground"
                  }`}
                >
                  {filter === "all" ? "All" : filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Sort Options */}
          <View className="flex-row gap-2">
            {["rating", "distance", "price"].map((sort) => (
              <TouchableOpacity
                key={sort}
                onPress={() => setSortBy(sort)}
                className={`px-3 py-2 rounded-lg ${
                  sortBy === sort ? "bg-primary" : "bg-surface border border-border"
                }`}
              >
                <Text
                  className={`text-xs font-semibold ${
                    sortBy === sort ? "text-background" : "text-foreground"
                  }`}
                >
                  {sort === "rating" && "⭐ Top Rated"}
                  {sort === "distance" && "📍 Nearest"}
                  {sort === "price" && "💰 Lowest Price"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Technician List */}
          <View className="gap-2">
            {filteredTechnicians.length > 0 ? (
              filteredTechnicians.map((tech) => (
                <TechnicianCard key={tech.id} tech={tech} />
              ))
            ) : (
              <View className="items-center gap-2 py-8">
                <Text className="text-2xl">🔍</Text>
                <Text className="text-foreground font-semibold">No technicians found</Text>
                <Text className="text-sm text-muted">Try adjusting your search</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
