import { ScrollView, Text, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/use-auth";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, logout, loading } = useAuth();
  const { data: paymentMethods } = trpc.payment.getPaymentMethods.useQuery();

  if (loading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </ScreenContainer>
    );
  }

  const handleLogout = async () => {
    await logout();
    router.push("/(tabs)");
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Profile</Text>
          </View>

          {/* User Info */}
          <View className="bg-surface rounded-2xl p-6 gap-4">
            <View className="items-center gap-3">
              <View className="w-16 h-16 rounded-full bg-primary items-center justify-center">
                <Text className="text-3xl font-bold text-background">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </Text>
              </View>
              <View className="items-center gap-1">
                <Text className="text-2xl font-bold text-foreground">
                  {user?.name || "User"}
                </Text>
                <Text className="text-sm text-muted">{user?.email || "No email"}</Text>
              </View>
            </View>
          </View>

          {/* Account Settings */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Account</Text>
            <TouchableOpacity className="bg-surface rounded-xl p-4 active:opacity-80">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">
                  Edit Profile
                </Text>
                <Text className="text-lg text-muted">›</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity className="bg-surface rounded-xl p-4 active:opacity-80">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">
                  Change Password
                </Text>
                <Text className="text-lg text-muted">›</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Payment Methods */}
          <View className="gap-3">
            <View className="flex-row justify-between items-center">
              <Text className="text-lg font-semibold text-foreground">
                Payment Methods
              </Text>
              <TouchableOpacity className="active:opacity-80">
                <Text className="text-primary font-semibold">Add</Text>
              </TouchableOpacity>
            </View>
            {paymentMethods && paymentMethods.length > 0 ? (
              paymentMethods.map((method) => (
                <View
                  key={method.id}
                  className="bg-surface rounded-xl p-4 flex-row justify-between items-center"
                >
                  <View>
                    <Text className="text-base font-semibold text-foreground">
                      {method.type === "card" && `•••• ${method.cardLast4}`}
                      {method.type === "upi" && method.upiId}
                      {method.type === "wallet" && "Wallet"}
                    </Text>
                    {method.isDefault && (
                      <Text className="text-xs text-muted">Default</Text>
                    )}
                  </View>
                  <TouchableOpacity className="active:opacity-80">
                    <Text className="text-error font-semibold">Remove</Text>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <View className="bg-surface rounded-xl p-4">
                <Text className="text-sm text-muted text-center">
                  No payment methods added
                </Text>
              </View>
            )}
          </View>

          {/* Preferences */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Preferences</Text>
            <TouchableOpacity className="bg-surface rounded-xl p-4 active:opacity-80">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">
                  Notifications
                </Text>
                <Text className="text-lg text-muted">›</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity className="bg-surface rounded-xl p-4 active:opacity-80">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">
                  Privacy & Security
                </Text>
                <Text className="text-lg text-muted">›</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Support */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Support</Text>
            <TouchableOpacity className="bg-surface rounded-xl p-4 active:opacity-80">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">
                  Help & FAQ
                </Text>
                <Text className="text-lg text-muted">›</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity className="bg-surface rounded-xl p-4 active:opacity-80">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">
                  Contact Support
                </Text>
                <Text className="text-lg text-muted">›</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity className="bg-surface rounded-xl p-4 active:opacity-80">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">
                  About RepairConnect
                </Text>
                <Text className="text-lg text-muted">›</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Logout */}
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-error bg-opacity-10 px-6 py-4 rounded-full active:opacity-80 mt-4"
          >
            <Text className="text-error font-semibold text-center">Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
