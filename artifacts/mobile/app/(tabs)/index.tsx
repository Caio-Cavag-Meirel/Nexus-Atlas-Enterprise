import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { router } from "expo-router";

import Colors from "@/constants/colors";

const C = Colors.dark;

const METRICS = [
  { id: "1", label: "Revenue", value: "$2.4M", change: "+12.3%", up: true, icon: "trending-up" as const },
  { id: "2", label: "Users", value: "84,291", change: "+8.1%", up: true, icon: "users" as const },
  { id: "3", label: "Churn", value: "2.1%", change: "-0.4%", up: false, icon: "user-minus" as const },
  { id: "4", label: "MRR", value: "$198K", change: "+5.7%", up: true, icon: "dollar-sign" as const },
];

const ACTIVITIES = [
  { id: "1", title: "Q4 Roadmap finalized", time: "2m ago", icon: "check-circle" as const, color: C.success },
  { id: "2", title: "New enterprise deal closed", time: "1h ago", icon: "briefcase" as const, color: C.tint },
  { id: "3", title: "API latency spike detected", time: "3h ago", icon: "alert-triangle" as const, color: C.warning },
  { id: "4", title: "Marketing campaign launched", time: "5h ago", icon: "zap" as const, color: C.accentLight },
  { id: "5", title: "Security audit completed", time: "1d ago", icon: "shield" as const, color: C.success },
];

function PulseBar({ delay = 0, height = 40 }: { delay?: number; height?: number }) {
  const anim = useRef(new Animated.Value(0.3)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 900, delay, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.3, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={{ height, flex: 1, borderRadius: 4, backgroundColor: C.tint, opacity: anim }} />;
}

function MetricCard({ metric, index }: { metric: typeof METRICS[0]; index: number }) {
  const slideAnim = useRef(new Animated.Value(30)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], flex: 1 }}>
      <Pressable
        onPress={() => router.push({ pathname: "/metric/[id]", params: { id: metric.id } })}
        style={({ pressed }) => [styles.metricCard, pressed && styles.metricCardPressed]}
      >
        <View style={styles.metricIconRow}>
          <View style={[styles.metricIconBg, { backgroundColor: metric.up ? `${C.tint}22` : `${C.accent}22` }]}>
            <Feather name={metric.icon} size={14} color={metric.up ? C.tint : C.accentLight} />
          </View>
          <Text style={[styles.metricChange, { color: metric.up ? C.success : C.danger }]}>
            {metric.change}
          </Text>
        </View>
        <Text style={styles.metricValue}>{metric.value}</Text>
        <Text style={styles.metricLabel}>{metric.label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export default function DashboardScreen() {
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
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerEyebrow}>Enterprise Dashboard</Text>
          <Text style={styles.headerTitle}>NEXUS Atlas</Text>
        </View>
        <Pressable style={styles.avatarBtn}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
        </Pressable>
      </View>

      {/* Status banner */}
      <View style={styles.statusBanner}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>All systems operational</Text>
        <Text style={styles.statusTime}>Updated just now</Text>
      </View>

      {/* Metrics */}
      <Text style={styles.sectionLabel}>Key Metrics</Text>
      <View style={styles.metricsGrid}>
        <View style={styles.metricsRow}>
          {METRICS.slice(0, 2).map((m, i) => <MetricCard key={m.id} metric={m} index={i} />)}
        </View>
        <View style={styles.metricsRow}>
          {METRICS.slice(2, 4).map((m, i) => <MetricCard key={m.id} metric={m} index={i + 2} />)}
        </View>
      </View>

      {/* Mini chart */}
      <Text style={styles.sectionLabel}>Performance</Text>
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Revenue Trend</Text>
          <View style={styles.chartBadge}>
            <Text style={styles.chartBadgeText}>30d</Text>
          </View>
        </View>
        <View style={styles.chartBars}>
          {[60, 40, 75, 55, 80, 65, 90, 70, 85, 60, 95, 75].map((h, i) => (
            <PulseBar key={i} height={h * 0.8} delay={i * 60} />
          ))}
        </View>
        <View style={styles.chartFooter}>
          <Text style={styles.chartFooterText}>Jan</Text>
          <Text style={styles.chartFooterText}>Feb</Text>
          <Text style={styles.chartFooterText}>Mar</Text>
        </View>
      </View>

      {/* Activity */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionLabel}>Recent Activity</Text>
        <Pressable>
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>
      <View style={styles.activityCard}>
        {ACTIVITIES.map((a, i) => (
          <View key={a.id} style={[styles.activityItem, i < ACTIVITIES.length - 1 && styles.activityDivider]}>
            <View style={[styles.activityIconBg, { backgroundColor: `${a.color}22` }]}>
              <Feather name={a.icon} size={14} color={a.color} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{a.title}</Text>
              <Text style={styles.activityTime}>{a.time}</Text>
            </View>
            <Feather name="chevron-right" size={14} color={C.textTertiary} />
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
    marginBottom: 16,
  },
  headerEyebrow: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: C.textTertiary,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  headerTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 28,
    color: C.text,
    letterSpacing: -0.5,
  },
  avatarBtn: {},
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.tint,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontFamily: "Inter_700Bold", fontSize: 14, color: "#fff" },
  statusBanner: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: `${C.success}15`,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: `${C.success}30`,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.success,
  },
  statusText: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.text, flex: 1 },
  statusTime: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  sectionLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: C.textSecondary,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginHorizontal: 20,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 12,
  },
  seeAll: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.tint },
  metricsGrid: { gap: 12, paddingHorizontal: 20, marginBottom: 28 },
  metricsRow: { flexDirection: "row", gap: 12 },
  metricCard: {
    flex: 1,
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
    gap: 6,
  },
  metricCardPressed: { opacity: 0.75 },
  metricIconRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  metricIconBg: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  metricChange: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  metricValue: { fontFamily: "Inter_700Bold", fontSize: 20, color: C.text, letterSpacing: -0.5 },
  metricLabel: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  chartCard: {
    marginHorizontal: 20,
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 28,
  },
  chartHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  chartTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  chartBadge: {
    backgroundColor: C.surfaceHigh,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  chartBadgeText: { fontFamily: "Inter_500Medium", fontSize: 11, color: C.textSecondary },
  chartBars: { flexDirection: "row", alignItems: "flex-end", gap: 4, height: 76, marginBottom: 8 },
  chartFooter: { flexDirection: "row", justifyContent: "space-between" },
  chartFooterText: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary },
  activityCard: {
    marginHorizontal: 20,
    backgroundColor: C.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
    marginBottom: 8,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
  },
  activityDivider: { borderBottomWidth: 1, borderBottomColor: C.border },
  activityIconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  activityContent: { flex: 1 },
  activityTitle: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.text },
  activityTime: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textSecondary, marginTop: 2 },
});
