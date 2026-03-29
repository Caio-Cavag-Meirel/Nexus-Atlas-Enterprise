import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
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

import Colors from "@/constants/colors";

const C = Colors.dark;

const PERIODS = ["7d", "30d", "90d", "1a"];

const DATA: Record<string, { adherence: number[]; checkins: number[]; labels: string[] }> = {
  "7d": {
    adherence: [72, 80, 75, 88, 82, 90, 85],
    checkins: [3, 5, 4, 6, 5, 7, 5],
    labels: ["S", "T", "Q", "Q", "S", "S", "D"],
  },
  "30d": {
    adherence: [65, 70, 75, 78, 80, 77, 82, 85, 83, 86, 88, 85],
    checkins: [12, 15, 13, 18, 16, 19, 20, 17, 21, 23, 20, 22],
    labels: ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10", "S11", "S12"],
  },
  "90d": {
    adherence: [60, 65, 68, 72, 75, 78, 80, 82, 79, 83, 85, 84],
    checkins: [40, 48, 52, 58, 63, 68, 71, 75, 70, 77, 80, 82],
    labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
  },
  "1a": {
    adherence: [55, 58, 62, 65, 70, 73, 76, 79, 78, 81, 83, 82],
    checkins: [120, 145, 160, 175, 190, 210, 225, 240, 228, 250, 265, 260],
    labels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  },
};

const TOP_STUDENTS = [
  { name: "Bruno Mendes", adherence: 95 },
  { name: "Lucas Ferreira", adherence: 92 },
  { name: "Ana Paula Lima", adherence: 88 },
  { name: "Diego Alves", adherence: 82 },
  { name: "Mariana Costa", adherence: 78 },
];

const PLAN_DIST = [
  { label: "Hipertrofia", count: 3, pct: 37, color: C.tint },
  { label: "Definição", count: 2, pct: 25, color: "#6C8EF5" },
  { label: "Reabilitação", count: 1, pct: 13, color: C.success },
  { label: "Performance", count: 1, pct: 12, color: "#EC4899" },
  { label: "Manutenção", count: 1, pct: 13, color: C.warning },
];

function AnimatedColumnBar({ value, maxValue, color, delay }: { value: number; maxValue: number; color: string; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    anim.setValue(0);
    Animated.timing(anim, { toValue: 1, duration: 600, delay, useNativeDriver: false }).start();
  }, [value]);
  const height = anim.interpolate({ inputRange: [0, 1], outputRange: [0, (value / maxValue) * 100] });
  return <Animated.View style={{ width: "75%", height, backgroundColor: color, borderRadius: 4 }} />;
}

function AnimatedHBar({ pct, color, delay }: { pct: number; color: string; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    anim.setValue(0);
    Animated.timing(anim, { toValue: pct, duration: 700, delay, useNativeDriver: false }).start();
  }, [pct]);
  return (
    <View style={{ flex: 1, height: 6, backgroundColor: C.surfaceElevated, borderRadius: 3, overflow: "hidden" }}>
      <Animated.View style={{ height: 6, borderRadius: 3, backgroundColor: color, width: anim.interpolate({ inputRange: [0, 100], outputRange: ["0%", "100%"] }) }} />
    </View>
  );
}

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const isWeb = Platform.OS === "web";
  const [period, setPeriod] = useState("30d");

  const pd = DATA[period];
  const slice = pd.labels.length <= 8 ? pd.labels.length : 8;
  const labels = pd.labels.slice(-slice);
  const adherence = pd.adherence.slice(-slice);
  const checkins = pd.checkins.slice(-slice);
  const maxAdh = Math.max(...adherence);
  const maxCi = Math.max(...checkins);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: tabBarHeight + (isWeb ? 34 : 20) }}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Analytics</Text>
          <Text style={styles.subtitle}>Performance dos seus alunos</Text>
        </View>
        <Pressable style={styles.exportBtn}>
          <Feather name="download" size={16} color={C.textSecondary} />
        </Pressable>
      </View>

      {/* Period */}
      <View style={styles.periodRow}>
        {PERIODS.map(p => (
          <Pressable key={p} style={[styles.periodBtn, period === p && styles.periodBtnActive]} onPress={() => setPeriod(p)}>
            <Text style={[styles.periodTxt, period === p && styles.periodTxtActive]}>{p}</Text>
          </Pressable>
        ))}
      </View>

      {/* KPI grid */}
      <View style={styles.kpiGrid}>
        {[
          { label: "Alunos Ativos", value: "8", delta: "+2", up: true, icon: "users" as const, color: C.tint },
          { label: "Adesão Média", value: "79%", delta: "+4%", up: true, icon: "activity" as const, color: C.success },
          { label: "Check-ins/Sem", value: "24", delta: "+3", up: true, icon: "check-square" as const, color: "#6C8EF5" },
          { label: "Retenção", value: "87%", delta: "-1%", up: false, icon: "shield" as const, color: C.warning },
        ].map(k => (
          <View key={k.label} style={styles.kpiCard}>
            <View style={[styles.kpiIcon, { backgroundColor: `${k.color}18` }]}>
              <Feather name={k.icon} size={15} color={k.color} />
            </View>
            <Text style={[styles.kpiValue, { color: k.color }]}>{k.value}</Text>
            <Text style={styles.kpiLabel}>{k.label}</Text>
            <View style={styles.kpiDelta}>
              <Feather name={k.up ? "trending-up" : "trending-down"} size={10} color={k.up ? C.success : C.danger} />
              <Text style={[styles.kpiDeltaTxt, { color: k.up ? C.success : C.danger }]}>{k.delta}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Adesão bar chart */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Adesão por período (%)</Text>
        <View style={styles.colChart}>
          {adherence.map((v, i) => (
            <View key={i} style={styles.colWrap}>
              <View style={styles.colBarArea}>
                <AnimatedColumnBar key={`${period}-${i}`} value={v} maxValue={maxAdh} color={C.tint} delay={i * 60} />
              </View>
              <Text style={styles.colLabel}>{labels[i]}</Text>
            </View>
          ))}
        </View>
        <View style={styles.chartFooter}>
          <Text style={styles.chartFooterTxt}>Média: {Math.round(adherence.reduce((a, b) => a + b, 0) / adherence.length)}%</Text>
          <Text style={styles.chartFooterTxt}>Máx: {maxAdh}%</Text>
        </View>
      </View>

      {/* Check-ins bar chart */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Check-ins realizados</Text>
        <View style={styles.colChart}>
          {checkins.map((v, i) => (
            <View key={i} style={styles.colWrap}>
              <View style={styles.colBarArea}>
                <AnimatedColumnBar key={`ci-${period}-${i}`} value={v} maxValue={maxCi} color="#6C8EF5" delay={i * 60} />
              </View>
              <Text style={styles.colLabel}>{labels[i]}</Text>
            </View>
          ))}
        </View>
        <View style={styles.chartFooter}>
          <Text style={styles.chartFooterTxt}>Total: {checkins.reduce((a, b) => a + b, 0)}</Text>
          <Text style={styles.chartFooterTxt}>Máx: {maxCi}</Text>
        </View>
      </View>

      {/* Ranking */}
      <Text style={styles.sectionTitle}>Ranking de Adesão</Text>
      <View style={styles.rankingCard}>
        {TOP_STUDENTS.map((s, i) => (
          <View key={s.name}>
            <View style={styles.rankRow}>
              <View style={[styles.rankNum, { backgroundColor: i === 0 ? `${C.tint}25` : C.surfaceElevated }]}>
                <Text style={[styles.rankNumTxt, { color: i === 0 ? C.tint : C.textTertiary }]}>{i + 1}</Text>
              </View>
              <Text style={styles.rankName}>{s.name}</Text>
              <AnimatedHBar pct={s.adherence} color={s.adherence >= 85 ? C.success : s.adherence >= 70 ? C.warning : C.danger} delay={i * 80} />
              <Text style={[styles.rankPct, { color: s.adherence >= 85 ? C.success : C.warning }]}>{s.adherence}%</Text>
            </View>
            {i < TOP_STUDENTS.length - 1 && <View style={[styles.div, { marginLeft: 52 }]} />}
          </View>
        ))}
      </View>

      {/* Distribution */}
      <Text style={styles.sectionTitle}>Distribuição por Plano</Text>
      <View style={styles.distCard}>
        {PLAN_DIST.map((d, i) => (
          <View key={d.label}>
            <View style={styles.distRow}>
              <View style={[styles.distDot, { backgroundColor: d.color }]} />
              <Text style={styles.distLabel}>{d.label}</Text>
              <AnimatedHBar pct={d.pct} color={d.color} delay={i * 80} />
              <Text style={[styles.distCount, { color: d.color }]}>{d.count}</Text>
            </View>
            {i < PLAN_DIST.length - 1 && <View style={styles.div} />}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 14, paddingTop: 8 },
  title: { fontFamily: "Inter_700Bold", fontSize: 28, color: C.text, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, marginTop: 2 },
  exportBtn: { width: 38, height: 38, borderRadius: 11, backgroundColor: C.surface, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: C.border },
  periodRow: { flexDirection: "row", marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 12, padding: 4, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  periodBtn: { flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 9 },
  periodBtnActive: { backgroundColor: C.tint },
  periodTxt: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.textSecondary },
  periodTxtActive: { color: C.background, fontFamily: "Inter_600SemiBold" },
  kpiGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 16, gap: 10, marginBottom: 16 },
  kpiCard: { width: "47%", backgroundColor: C.surface, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: C.border },
  kpiIcon: { width: 30, height: 30, borderRadius: 8, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  kpiValue: { fontFamily: "Inter_700Bold", fontSize: 22, letterSpacing: -0.5 },
  kpiLabel: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textSecondary, marginTop: 2, marginBottom: 4 },
  kpiDelta: { flexDirection: "row", alignItems: "center", gap: 3 },
  kpiDeltaTxt: { fontFamily: "Inter_500Medium", fontSize: 11 },
  chartCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border, marginBottom: 14 },
  chartTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text, marginBottom: 16 },
  colChart: { flexDirection: "row", alignItems: "flex-end", height: 120, gap: 4 },
  colWrap: { flex: 1, alignItems: "center", gap: 4, height: "100%", justifyContent: "flex-end" },
  colBarArea: { width: "100%", height: 100, alignItems: "center", justifyContent: "flex-end" },
  colLabel: { fontFamily: "Inter_400Regular", fontSize: 9, color: C.textTertiary },
  chartFooter: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  chartFooterTxt: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary },
  sectionTitle: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.text, paddingHorizontal: 20, marginBottom: 12 },
  rankingCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.border, overflow: "hidden", marginBottom: 20 },
  rankRow: { flexDirection: "row", alignItems: "center", padding: 14, gap: 10 },
  rankNum: { width: 26, height: 26, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  rankNumTxt: { fontFamily: "Inter_700Bold", fontSize: 12 },
  rankName: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.text, width: 120 },
  rankPct: { fontFamily: "Inter_600SemiBold", fontSize: 12, width: 38, textAlign: "right" },
  div: { height: 1, backgroundColor: C.border },
  distCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.border, overflow: "hidden", marginBottom: 20 },
  distRow: { flexDirection: "row", alignItems: "center", padding: 14, gap: 10 },
  distDot: { width: 8, height: 8, borderRadius: 4 },
  distLabel: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, width: 88 },
  distCount: { fontFamily: "Inter_600SemiBold", fontSize: 13, width: 18, textAlign: "right" },
});
