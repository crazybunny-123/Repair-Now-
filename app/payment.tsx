import { ScrollView, Text, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";

export default function PaymentScreen() {
  const router = useRouter();
  const colors = useColors();
  const { jobId } = useLocalSearchParams();
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [tip, setTip] = useState(0);

  const { data: job } = trpc.user.getJobDetails.useQuery(
    { jobId: parseInt(jobId as string) },
    { enabled: !!jobId }
  );

  const { data: paymentMethods } = trpc.payment.getPaymentMethods.useQuery();

  const processPaymentMutation = trpc.payment.processPayment.useMutation({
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

  const amount = job.finalPrice ? parseFloat(job.finalPrice as any) : 0;
  const totalAmount = amount + tip;

  const handlePayment = async () => {
    try {
      await processPaymentMutation.mutateAsync({
        jobId: job.id,
        amount,
        tip,
        paymentMethod: selectedMethod as any,
      });
    } catch (error) {
      console.error("Payment error:", error);
    }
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
            <Text className="text-3xl font-bold text-foreground">Payment</Text>
          </View>

          {/* Amount Summary */}
          <View className="bg-surface rounded-2xl p-6 gap-4">
            <View className="gap-2">
              <Text className="text-sm text-muted">Service Cost</Text>
              <Text className="text-3xl font-bold text-foreground">
                ${amount.toFixed(2)}
              </Text>
            </View>

            {tip > 0 && (
              <View className="pt-4 border-t border-border">
                <View className="flex-row justify-between mb-2">
                  <Text className="text-sm text-muted">Tip</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    ${tip.toFixed(2)}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-base font-bold text-foreground">Total</Text>
                  <Text className="text-base font-bold text-primary">
                    ${totalAmount.toFixed(2)}
                  </Text>
                </View>
              </View>
            )}
          </View>

          {/* Tip Options */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">
              Add a tip for the technician
            </Text>
            <View className="gap-2">
              {[0, 5, 10, 20].map((tipAmount) => (
                <TouchableOpacity
                  key={tipAmount}
                  onPress={() => setTip(tipAmount)}
                  className={`p-4 rounded-xl border-2 ${
                    tip === tipAmount
                      ? "border-primary bg-primary bg-opacity-10"
                      : "border-border"
                  } active:opacity-80`}
                >
                  <View className="flex-row justify-between items-center">
                    <Text
                      className={`font-semibold ${
                        tip === tipAmount ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {tipAmount === 0 ? "No tip" : `$${tipAmount}`}
                    </Text>
                    {tipAmount > 0 && (
                      <Text className="text-sm text-muted">
                        {((tipAmount / amount) * 100).toFixed(0)}%
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Payment Method */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">
              Payment Method
            </Text>
            <View className="gap-2">
              {paymentMethods?.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  onPress={() => setSelectedMethod(method.type)}
                  className={`p-4 rounded-xl border-2 ${
                    selectedMethod === method.type
                      ? "border-primary bg-primary bg-opacity-10"
                      : "border-border"
                  } active:opacity-80`}
                >
                  <View className="flex-row justify-between items-center">
                    <View>
                      <Text
                        className={`font-semibold ${
                          selectedMethod === method.type
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {method.type === "card" && `•••• ${method.cardLast4}`}
                        {method.type === "upi" && method.upiId}
                        {method.type === "wallet" && "Wallet"}
                      </Text>
                    </View>
                    {method.isDefault && (
                      <Text className="text-xs text-muted">Default</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity className="border-2 border-primary px-6 py-4 rounded-full active:opacity-80">
              <Text className="text-primary font-semibold text-center">
                Add New Payment Method
              </Text>
            </TouchableOpacity>
          </View>

          {/* Payment Button */}
          <TouchableOpacity
            onPress={handlePayment}
            disabled={processPaymentMutation.isPending}
            className="bg-success px-6 py-4 rounded-full active:opacity-80 disabled:opacity-50 mt-4"
          >
            {processPaymentMutation.isPending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-background font-semibold text-center text-base">
                Pay ${totalAmount.toFixed(2)}
              </Text>
            )}
          </TouchableOpacity>

          {/* Security Info */}
          <View className="bg-surface rounded-2xl p-4 gap-2">
            <Text className="text-xs font-semibold text-foreground">
              🔒 Your payment is secure
            </Text>
            <Text className="text-xs text-muted">
              All transactions are encrypted and processed securely
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
