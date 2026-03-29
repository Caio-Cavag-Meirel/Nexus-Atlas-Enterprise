import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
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

import Colors from "@/constants/colors";
import { useAuth } from "@/context/auth";

const C = Colors.dark;

const KPI = [
  { id: "1", label: "Alunos Ativos", value: "8", sub: "+2 este mês", icon: "users" as const, color: C.tint, up: true },
  { id: "2", label: "Adesão Média", value: "79%", sub: "+4% vs semana passada", icon: "activity" as const, color: C.success, up: true },
  { id: "3", label: "Check-ins Hoje", value: "5", sub: "3 pendentes", icon: "check-circle" as const, color: "#6C8EF5", up: true },
  { id: "4", label: "Prescrições", value: "12", sub: "2 para revisar", icon: "file-text" as const, color: C.warning, up: false },
];

const QUICK_ACTIONS = [
  { id: "1", icon: "user-plus" as const, label: "Novo Aluno", color: C.tint },
  { id: "2", icon: "file-text" as const, label: "Prescrição", color: "#6C8EF5" },
  { id: "3", icon: "cpu" as const, label: "Atlas IA", color: "#8B5CF6" },
  { id: "4", icon: "camera" as const, label: "Scanner", color: C.success },
];

const ALERTS = [
  { id: "1", student: "Rafael Souza", msg: "45% de adesão — baixo há 2 semanas", type: "warning" as const, icon: "alert-triangle" as const },
  { id: "2", student: "Fernanda Rocha", msg: "Sem check-in há 7 dias", type: "danger" as const, icon: "user-x" as const },
  { id: "3", student: "Camila Torres", msg: "Prescrição vence em 3 dias", type: "info" as const, icon: "clock" as const },
];

const RECENT_CHECKINS = [
  { id: "1", name: "Lucas Ferreira", time: "10:30", workout: "Peito + Tríceps", icon: "LF" },
  { id: "2", name: "Ana Paula Lima", time: "09:15", workout: "Reabilitação Lombar", icon: "AL" },
  { id: "3", name: "Bruno Mendes", time: "07:45", workout: "Lower Body Power", icon: "BM" },
];

function PulseBar({ delay = 0, h = 32 }: { delay?: number; h?: number }) {
  const anim = useRef(new Animated.Value(0.25)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 850, delay, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.25, duration: 850, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={{ height: h, flex: 1, borderRadius: 3, backgroundColor: C.tint, opacity: anim }} />;
}

function KpiCard({ kpi }: { kpi: typeof KPI[0] }) {
  return (
    <Pressable style={styles.kpiCard}>
      <View style={[styles.kpiIcon, { backgroundColor: `${kpi.color}18` }]}>
        <Feather name={kpi.icon} size={18} color={kpi.color} />
      </View>
      <Text style={styles.kpiValue}>{kpi.value}</Text>
      <Text style={styles.kpiLabel}>{kpi.label}</Text>
      <View style={styles.kpiSub}>
        <Feather name={kpi.up ? "arrow-up-right" : "arrow-down-right"} size={11} color={kpi.up ? C.success : C.warning} />
        <Text style={[styles.kpiSubText, { color: kpi.up ? C.success : C.warning }]}>{kpi.sub}</Text>
      </View>
    </Pressable>
  );
}

const alertColors = { warning: C.warning, danger: C.danger, info: "#6C8EF5" };

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { user } = useAuth();
  const isWeb = Platform.OS === "web";

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";

  return (
    <ScrollView
      style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: tabBarHeight + (isWeb ? 34 : 20) }}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greeting}, {user?.name?.split(" ")[0] ?? "Personal"}</Text>
          <Text style={styles.date}>{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</Text>
        </View>
        <Pressable style={styles.notifBtn}>
          <Feather name="bell" size={20} color={C.textSecondary} />
          <View style={styles.notifDot} />
        </Pressable>
      </View>

      {/* KPIs */}
      <View style={styles.kpiGrid}>
        {KPI.map((k) => <KpiCard key={k.id} kpi={k} />)}
      </View>

      {/* Mini Chart */}
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Adesão Semanal</Text>
          <Text style={styles.chartSub}>Média: 79%</Text>
        </View>
        <View style={styles.chartBars}>
          {[60, 75, 82, 70, 90, 85, 79].map((h, i) => (
            <View key={i} style={styles.barWrap}>
              <PulseBar delay={i * 80} h={h * 0.7} />
              <Text style={styles.barLabel}>{["S", "T", "Q", "Q", "S", "S", "D"][i]}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Ações Rápidas</Text>
      <View style={styles.actionsRow}>
        {QUICK_ACTIONS.map((a) => (
          <Pressable
            key={a.id}
            style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.8 }]}
            onPress={() => {
              if (a.id === "3") router.push("/(tabs)/atlas");
              else if (a.id === "4") router.push("/(tabs)/scanner");
              else if (a.id === "1") router.push("/(tabs)/students");
            }}
          >
            <View style={[styles.actionIcon, { backgroundColor: `${a.color}20` }]}>
              <Feather name={a.icon} size={20} color={a.color} />
            </View>
            <Text style={styles.actionLabel}>{a.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Alerts */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Alertas</Text>
        <View style={styles.alertBadge}><Text style={styles.alertBadgeText}>{ALERTS.length}</Text></View>
      </View>
      <View style={styles.alertsContainer}>
        {ALERTS.map((alert, idx) => (
          <View key={alert.id}>
            <Pressable style={styles.alertRow} onPress={() => {}}>
              <View style={[styles.alertIcon, { backgroundColor: `${alertColors[alert.type]}18` }]}>
                <Feather name={alert.icon} size={16} color={alertColors[alert.type]} />
              </View>
              <View style={styles.alertBody}>
                <Text style={styles.alertStudent}>{alert.student}</Text>
                <Text style={styles.alertMsg}>{alert.msg}</Text>
              </View>
              <Feather name="chevron-right" size={14} color={C.textTertiary} />
            </Pressable>
            {idx < ALERTS.length - 1 && <View style={styles.alertDivider} />}
          </View>
        ))}
      </View>

      {/* Recent Check-ins */}
      <Text style={styles.sectionTitle}>Check-ins de Hoje</Text>
      <View style={styles.checkinContainer}>
        {RECENT_CHECKINS.map((ci, idx) => (
          <View key={ci.id}>
            <View style={styles.checkinRow}>
              <View style={styles.checkinAvatar}>
                <Text style={styles.checkinAvatarText}>{ci.icon}</Text>
              </View>
              <View style={styles.checkinBody}>
                <Text style={styles.checkinName}>{ci.name}</Text>
                <Text style={styles.checkinWorkout}>{ci.workout}</Text>
              </View>
              <Text style={styles.checkinTime}>{ci.time}</Text>
            </View>
            {idx < RECENT_CHECKINS.length - 1 && <View style={styles.alertDivider} />}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20 },
  greeting: { fontFamily: "Inter_700Bold", fontSize: 22, color: C.text, letterSpacing: -0.3 },
  date: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, marginTop: 2, textTransform: "capitalize" },
  notifBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: C.surface, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: C.border },
  notifDot: { position: "absolute", top: 8, right: 8, width: 8, height: 8, borderRadius: 4, backgroundColor: C.tint, borderWidth: 2, borderColor: C.background },
  kpiGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 16, gap: 10, marginBottom: 16 },
  kpiCard: { width: "47%", backgroundColor: C.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border },
  kpiIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  kpiValue: { fontFamily: "Inter_700Bold", fontSize: 24, color: C.text, letterSpacing: -0.5, marginBottom: 2 },
  kpiLabel: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginBottom: 6 },
  kpiSub: { flexDirection: "row", alignItems: "center", gap: 3 },
  kpiSubText: { fontFamily: "Inter_400Regular", fontSize: 11 },
  chartCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border, marginBottom: 24 },
  chartHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  chartTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  chartSub: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  chartBars: { flexDirection: "row", alignItems: "flex-end", gap: 6, height: 70 },
  barWrap: { flex: 1, alignItems: "center", gap: 4, justifyContent: "flex-end" },
  barLabel: { fontFamily: "Inter_500Medium", fontSize: 10, color: C.textTertiary },
  sectionTitle: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.text, paddingHorizontal: 20, marginBottom: 12 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 20, marginBottom: 12 },
  alertBadge: { backgroundColor: C.danger, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  alertBadgeText: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: "#fff" },
  actionsRow: { flexDirection: "row", paddingHorizontal: 20, gap: 10, marginBottom: 24 },
  actionBtn: { flex: 1, alignItems: "center", gap: 8 },
  actionIcon: { width: 52, height: 52, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontFamily: "Inter_500Medium", fontSize: 11, color: C.textSecondary, textAlign: "center" },
  alertsContainer: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.border, overflow: "hidden", marginBottom: 24 },
  alertRow: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  alertIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  alertBody: { flex: 1 },
  alertStudent: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.text },
  alertMsg: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  alertDivider: { height: 1, backgroundColor: C.border, marginLeft: 62 },
  checkinContainer: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.border, overflow: "hidden", marginBottom: 16 },
  checkinRow: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  checkinAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: `${C.tint}25`, alignItems: "center", justifyContent: "center" },
  checkinAvatarText: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.tint },
  checkinBody: { flex: 1 },
  checkinName: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.text },
  checkinWorkout: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  checkinTime: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.textTertiary },
});
