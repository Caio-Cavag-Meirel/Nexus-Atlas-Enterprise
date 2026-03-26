import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import Colors from "@/constants/colors";

const C = Colors.dark;

const KPI_ROWS = [
  { label: "Daily Active Users", value: "12,840", delta: "+4.2%", up: true },
  { label: "Avg. Session Duration", value: "8m 34s", delta: "+1.1%", up: true },
  { label: "Bounce Rate", value: "31.2%", delta: "-2.3%", up: false },
  { label: "Conversion Rate", value: "3.7%", delta: "+0.9%", up: true },
  { label: "API Uptime", value: "99.98%", delta: "0.0%", up: true },
  { label: "Avg. Response Time", value: "142ms", delta: "-18ms", up: false },
];

const REGIONS = [
  { name: "North America", pct: 48, color: C.tint },
  { name: "Europe", pct: 27, color: C.accent },
  { name: "APAC", pct: 17, color: C.success },
  { name: "Other", pct: 8, color: C.textTertiary },
];

function AnimatedBar({ pct, color, delay }: { pct: number; color: string; delay: number }) {
  const width = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(width, {
      toValue: pct,
      duration: 600,
      delay,
      useNativeDriver: false,
    }).start();
  }, []);
  return (
    <View style={styles.barTrack}>
      <Animated.View
        style={[
          styles.barFill,
          { backgroundColor: color, width: width.interpolate({ inputRange: [0, 100], outputRange: ["0%", "100%"] }) },
        ]}
      />
    </View>
  );
}

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : tabBarHeight;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 16 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <View style={styles.periodBadge}>
          <Text style={styles.periodText}>Last 30d</Text>
        </View>
      </View>

      {/* Summary cards */}
      <View style={styles.summaryRow}>
        {[
          { label: "Total Events", value: "4.2M", icon: "zap" as const, color: C.tint },
          { label: "Errors", value: "0.03%", icon: "alert-circle" as const, color: C.danger },
        ].map((s) => (
          <View key={s.label} style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: `${s.color}20` }]}>
              <Feather name={s.icon} size={16} color={s.color} />
            </View>
            <Text style={styles.summaryValue}>{s.value}</Text>
            <Text style={styles.summaryLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* KPI Table */}
      <Text style={styles.sectionLabel}>Performance KPIs</Text>
      <View style={styles.card}>
        {KPI_ROWS.map((k, i) => (
          <View key={k.label} style={[styles.kpiRow, i < KPI_ROWS.length - 1 && styles.kpiDivider]}>
            <Text style={styles.kpiLabel}>{k.label}</Text>
            <View style={styles.kpiRight}>
              <Text style={styles.kpiValue}>{k.value}</Text>
              <View style={[styles.deltaBadge, { backgroundColor: k.up ? `${C.success}20` : `${C.danger}20` }]}>
                <Text style={[styles.deltaText, { color: k.up ? C.success : C.danger }]}>{k.delta}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Regions */}
      <Text style={styles.sectionLabel}>Traffic by Region</Text>
      <View style={styles.card}>
        {REGIONS.map((r, i) => (
          <View key={r.name} style={[styles.regionRow, i < REGIONS.length - 1 && styles.kpiDivider]}>
            <View style={styles.regionTop}>
              <View style={[styles.regionDot, { backgroundColor: r.color }]} />
              <Text style={styles.regionName}>{r.name}</Text>
              <Text style={styles.regionPct}>{r.pct}%</Text>
            </View>
            <AnimatedBar pct={r.pct} color={r.color} delay={i * 100} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: { fontFamily: "Inter_700Bold", fontSize: 28, color: C.text, letterSpacing: -0.5 },
  periodBadge: {
    backgroundColor: C.surfaceHigh,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  periodText: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.textSecondary },
  summaryRow: { flexDirection: "row", gap: 12, paddingHorizontal: 20, marginBottom: 28 },
  summaryCard: {
    flex: 1,
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
    gap: 8,
  },
  summaryIcon: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  summaryValue: { fontFamily: "Inter_700Bold", fontSize: 22, color: C.text, letterSpacing: -0.5 },
  summaryLabel: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  sectionLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: C.textSecondary,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginHorizontal: 20,
    marginBottom: 12,
  },
  card: {
    marginHorizontal: 20,
    backgroundColor: C.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
    marginBottom: 28,
  },
  kpiRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
  },
  kpiDivider: { borderBottomWidth: 1, borderBottomColor: C.border },
  kpiLabel: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, flex: 1 },
  kpiRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  kpiValue: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  deltaBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  deltaText: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  regionRow: { padding: 14, gap: 8 },
  regionTop: { flexDirection: "row", alignItems: "center", gap: 8 },
  regionDot: { width: 8, height: 8, borderRadius: 4 },
  regionName: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.text, flex: 1 },
  regionPct: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.textSecondary },
  barTrack: { height: 4, backgroundColor: C.border, borderRadius: 2, overflow: "hidden" },
  barFill: { height: 4, borderRadius: 2 },
});
