import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const C = Colors.dark;

const METRICS: Record<string, { label: string; value: string; change: string; up: boolean; detail: string }> = {
  "1": { label: "Revenue", value: "$2.4M", change: "+12.3%", up: true, detail: "Total revenue this quarter across all enterprise tiers. Up from $2.1M in Q3." },
  "2": { label: "Users", value: "84,291", change: "+8.1%", up: true, detail: "Monthly active users across all plans. Growth driven by APAC expansion." },
  "3": { label: "Churn", value: "2.1%", change: "-0.4%", up: false, detail: "Monthly churn rate. Reduction attributed to improved onboarding flow." },
  "4": { label: "MRR", value: "$198K", change: "+5.7%", up: true, detail: "Monthly recurring revenue. Enterprise tier now accounts for 71% of MRR." },
};

export default function MetricDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const metric = METRICS[id ?? "1"] ?? METRICS["1"];
  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={20} color={C.text} />
        </Pressable>
        <Text style={styles.headerTitle}>{metric.label}</Text>
        <View style={{ width: 36 }} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}>
        <View style={styles.heroCard}>
          <Text style={styles.heroValue}>{metric.value}</Text>
          <View style={[styles.changeBadge, { backgroundColor: metric.up ? `${C.success}20` : `${C.danger}20` }]}>
            <Feather name={metric.up ? "trending-up" : "trending-down"} size={14} color={metric.up ? C.success : C.danger} />
            <Text style={[styles.changeText, { color: metric.up ? C.success : C.danger }]}>{metric.change} this period</Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Context</Text>
          <Text style={styles.detail}>{metric.detail}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: C.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.text, flex: 1, textAlign: "center" },
  heroCard: { backgroundColor: C.surface, borderRadius: 16, padding: 24, borderWidth: 1, borderColor: C.border, alignItems: "center", gap: 12 },
  heroValue: { fontFamily: "Inter_700Bold", fontSize: 48, color: C.text, letterSpacing: -1 },
  changeBadge: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  changeText: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  card: { backgroundColor: C.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: C.border },
  label: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textTertiary, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 },
  detail: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textSecondary, lineHeight: 22 },
});
