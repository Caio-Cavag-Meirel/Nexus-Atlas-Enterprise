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

// ─────────────────────────────────────────────
// Shared helpers
// ─────────────────────────────────────────────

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

// ─────────────────────────────────────────────
// Personal Trainer Dashboard
// ─────────────────────────────────────────────

const PT_KPI = [
  { id: "1", label: "Alunos Ativos", value: "8", sub: "+2 este mês", icon: "users" as const, color: C.tint, up: true },
  { id: "2", label: "Adesão Média", value: "79%", sub: "+4% vs semana passada", icon: "activity" as const, color: C.success, up: true },
  { id: "3", label: "Check-ins Hoje", value: "5", sub: "3 pendentes", icon: "check-circle" as const, color: "#6C8EF5", up: true },
  { id: "4", label: "Prescrições", value: "12", sub: "2 para revisar", icon: "file-text" as const, color: C.warning, up: false },
];

const PT_ACTIONS = [
  { id: "1", icon: "user-plus" as const, label: "Novo Aluno", onPress: () => router.push("/(tabs)/students") },
  { id: "2", icon: "file-text" as const, label: "Prescrição", onPress: () => router.push("/prescriptions" as any) },
  { id: "3", icon: "cpu" as const, label: "Atlas IA", onPress: () => router.push("/(tabs)/atlas") },
  { id: "4", icon: "camera" as const, label: "Scanner", onPress: () => router.push("/(tabs)/scanner") },
];

const PT_ALERTS = [
  { id: "1", student: "Rafael Souza", msg: "45% de adesão — baixo há 2 semanas", type: "warning" as const, icon: "alert-triangle" as const },
  { id: "2", student: "Fernanda Rocha", msg: "Sem check-in há 7 dias", type: "danger" as const, icon: "user-x" as const },
  { id: "3", student: "Camila Torres", msg: "Prescrição vence em 3 dias", type: "info" as const, icon: "clock" as const },
];

const PT_CHECKINS = [
  { id: "1", name: "Lucas Ferreira", time: "10:30", workout: "Peito + Tríceps", icon: "LF" },
  { id: "2", name: "Ana Paula Lima", time: "09:15", workout: "Reabilitação Lombar", icon: "AL" },
  { id: "3", name: "Bruno Mendes", time: "07:45", workout: "Lower Body Power", icon: "BM" },
];

const alertColors = { warning: C.warning, danger: C.danger, info: "#6C8EF5" };

function PersonalTrainerDashboard({ insets, tabBarHeight, isWeb }: { insets: any; tabBarHeight: number; isWeb: boolean }) {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";

  return (
    <ScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: tabBarHeight + (isWeb ? 34 : 20) }}
    >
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

      <View style={styles.kpiGrid}>
        {PT_KPI.map(k => (
          <Pressable key={k.id} style={styles.kpiCard}>
            <View style={[styles.kpiIcon, { backgroundColor: `${k.color}18` }]}>
              <Feather name={k.icon} size={18} color={k.color} />
            </View>
            <Text style={styles.kpiValue}>{k.value}</Text>
            <Text style={styles.kpiLabel}>{k.label}</Text>
            <View style={styles.kpiSub}>
              <Feather name={k.up ? "arrow-up-right" : "arrow-down-right"} size={11} color={k.up ? C.success : C.warning} />
              <Text style={[styles.kpiSubText, { color: k.up ? C.success : C.warning }]}>{k.sub}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Adesão Semanal</Text>
          <Text style={styles.chartSub}>Média: 79%</Text>
        </View>
        <View style={styles.chartBars}>
          {[60, 75, 82, 70, 90, 85, 79].map((h, i) => (
            <View key={i} style={styles.barWrap}>
              <PulseBar delay={i * 80} h={h * 0.7} />
              <Text style={styles.barLabel}>{["S","T","Q","Q","S","S","D"][i]}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ações Rápidas</Text>
      <View style={styles.actionsRow}>
        {PT_ACTIONS.map(a => (
          <Pressable key={a.id} style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.8 }]} onPress={a.onPress}>
            <View style={styles.actionIcon}><Feather name={a.icon} size={20} color={C.tint} /></View>
            <Text style={styles.actionLabel}>{a.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Alertas</Text>
        <View style={styles.alertBadge}><Text style={styles.alertBadgeText}>{PT_ALERTS.length}</Text></View>
      </View>
      <View style={styles.listCard}>
        {PT_ALERTS.map((alert, idx) => (
          <View key={alert.id}>
            <Pressable style={styles.listRow}>
              <View style={[styles.listIcon, { backgroundColor: `${alertColors[alert.type]}18` }]}>
                <Feather name={alert.icon} size={16} color={alertColors[alert.type]} />
              </View>
              <View style={styles.listBody}>
                <Text style={styles.listTitle}>{alert.student}</Text>
                <Text style={styles.listSub}>{alert.msg}</Text>
              </View>
              <Feather name="chevron-right" size={14} color={C.textTertiary} />
            </Pressable>
            {idx < PT_ALERTS.length - 1 && <View style={[styles.rowDiv, { marginLeft: 62 }]} />}
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Check-ins de Hoje</Text>
      <View style={styles.listCard}>
        {PT_CHECKINS.map((ci, idx) => (
          <View key={ci.id}>
            <View style={styles.listRow}>
              <View style={styles.ciAvatar}><Text style={styles.ciAvatarTxt}>{ci.icon}</Text></View>
              <View style={styles.listBody}>
                <Text style={styles.listTitle}>{ci.name}</Text>
                <Text style={styles.listSub}>{ci.workout}</Text>
              </View>
              <Text style={styles.ciTime}>{ci.time}</Text>
            </View>
            {idx < PT_CHECKINS.length - 1 && <View style={[styles.rowDiv, { marginLeft: 62 }]} />}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

// ─────────────────────────────────────────────
// Student Dashboard
// ─────────────────────────────────────────────

const STUDENT_WORKOUT = {
  name: "Treino A — Peito + Tríceps",
  exercises: [
    { name: "Supino Reto", sets: "4x8-10", load: "80kg", done: true },
    { name: "Supino Inclinado", sets: "3x10-12", load: "60kg", done: true },
    { name: "Crucifixo", sets: "3x12", load: "16kg", done: false },
    { name: "Tríceps Pulley", sets: "4x12", load: "35kg", done: false },
    { name: "Tríceps Francês", sets: "3x12", load: "20kg", done: false },
  ],
};

const STUDENT_EVOLUTION = [68, 72, 74, 71, 76, 78, 79];
const EV_LABELS = ["S1","S2","S3","S4","S5","S6","Agora"];

function StudentDashboard({ insets, tabBarHeight, isWeb }: { insets: any; tabBarHeight: number; isWeb: boolean }) {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  const doneCount = STUDENT_WORKOUT.exercises.filter(e => e.done).length;
  const total = STUDENT_WORKOUT.exercises.length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <ScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: tabBarHeight + (isWeb ? 34 : 20) }}
    >
      {/* Greeting */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greeting}, {user?.name?.split(" ")[0] ?? "Aluno"}</Text>
          <Text style={styles.date}>{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</Text>
        </View>
        <Pressable style={styles.notifBtn}>
          <Feather name="bell" size={20} color={C.textSecondary} />
        </Pressable>
      </View>

      {/* Weekly streak */}
      <View style={styles.streakCard}>
        <View style={styles.streakLeft}>
          <Feather name="zap" size={24} color={C.tint} />
          <View>
            <Text style={styles.streakValue}>12 dias</Text>
            <Text style={styles.streakLabel}>Sequência de treinos</Text>
          </View>
        </View>
        <View style={styles.streakWeek}>
          {["S","T","Q","Q","S","S","D"].map((d, i) => (
            <View key={i} style={[styles.streakDay, i < 5 && { backgroundColor: C.tint }]}>
              <Text style={[styles.streakDayTxt, i < 5 && { color: C.background }]}>{d}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Today's workout */}
      <Text style={styles.sectionTitle}>Treino de Hoje</Text>
      <View style={styles.workoutCard}>
        <View style={styles.workoutHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.workoutName}>{STUDENT_WORKOUT.name}</Text>
            <Text style={styles.workoutProgress}>{doneCount}/{total} exercícios · {pct}%</Text>
          </View>
          <View style={styles.workoutCircle}>
            <Text style={styles.workoutCircleTxt}>{pct}%</Text>
          </View>
        </View>
        {/* Progress bar */}
        <View style={styles.workoutBar}>
          <View style={[styles.workoutBarFill, { width: `${pct}%` as any }]} />
        </View>
        {/* Exercises */}
        <View style={styles.exerciseList}>
          {STUDENT_WORKOUT.exercises.map((ex, i) => (
            <View key={ex.name}>
              <View style={styles.exerciseRow}>
                <View style={[styles.exerciseCheck, ex.done && styles.exerciseCheckDone]}>
                  {ex.done && <Feather name="check" size={12} color={C.background} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.exerciseName, ex.done && styles.exerciseDone]}>{ex.name}</Text>
                  <Text style={styles.exerciseMeta}>{ex.sets} · {ex.load}</Text>
                </View>
              </View>
              {i < STUDENT_WORKOUT.exercises.length - 1 && <View style={[styles.rowDiv, { marginLeft: 40 }]} />}
            </View>
          ))}
        </View>
        <Pressable style={styles.startBtn}>
          <Feather name="play" size={16} color={C.background} />
          <Text style={styles.startBtnTxt}>{doneCount > 0 ? "Continuar treino" : "Iniciar treino"}</Text>
        </Pressable>
      </View>

      {/* Stats row */}
      <Text style={styles.sectionTitle}>Minha Evolução</Text>
      <View style={styles.studentStats}>
        {[
          { label: "Adesão", value: "78%", color: C.tint, icon: "activity" as const },
          { label: "Peso Atual", value: "82kg", color: "#6C8EF5", icon: "loader" as const },
          { label: "G. Corporal", value: "16%", color: C.success, icon: "percent" as const },
        ].map(s => (
          <View key={s.label} style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: `${s.color}18` }]}>
              <Feather name={s.icon} size={16} color={s.color} />
            </View>
            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Adherence sparkline */}
      <View style={styles.evoCard}>
        <Text style={styles.evoTitle}>Adesão Semanal</Text>
        <View style={styles.evoChart}>
          {STUDENT_EVOLUTION.map((v, i) => (
            <View key={i} style={styles.evoCol}>
              <PulseBar delay={i * 100} h={v * 0.8} />
              <Text style={styles.evoLabel}>{EV_LABELS[i]}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Next prescription */}
      <Text style={styles.sectionTitle}>Prescrição Atual</Text>
      <View style={styles.prescCard}>
        <View style={styles.prescHeader}>
          <View style={[styles.prescIcon, { backgroundColor: `${C.tint}18` }]}>
            <Feather name="file-text" size={18} color={C.tint} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.prescName}>Hipertrofia Upper/Lower</Text>
            <Text style={styles.prescMeta}>4x/semana · Fase 2 — Acumulação</Text>
          </View>
          <View style={styles.prescActive}>
            <Text style={styles.prescActiveTxt}>Ativa</Text>
          </View>
        </View>
        <View style={styles.prescStats}>
          {[
            { label: "Semanas", value: "3/8" },
            { label: "Sessões", value: "12" },
            { label: "Adesão", value: "92%" },
          ].map(ps => (
            <View key={ps.label} style={styles.prescStat}>
              <Text style={styles.prescStatValue}>{ps.value}</Text>
              <Text style={styles.prescStatLabel}>{ps.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

// ─────────────────────────────────────────────
// Root — role-based switch
// ─────────────────────────────────────────────

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { user } = useAuth();
  const isWeb = Platform.OS === "web";
  const pt = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: pt }]}>
      {user?.role === "student"
        ? <StudentDashboard insets={insets} tabBarHeight={tabBarHeight} isWeb={isWeb} />
        : <PersonalTrainerDashboard insets={insets} tabBarHeight={tabBarHeight} isWeb={isWeb} />
      }
    </View>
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
  actionIcon: { width: 52, height: 52, borderRadius: 16, backgroundColor: `${C.tint}18`, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontFamily: "Inter_500Medium", fontSize: 11, color: C.textSecondary, textAlign: "center" },
  listCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.border, overflow: "hidden", marginBottom: 24 },
  listRow: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  listIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  listBody: { flex: 1 },
  listTitle: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.text },
  listSub: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  rowDiv: { height: 1, backgroundColor: C.border },
  ciAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: `${C.tint}25`, alignItems: "center", justifyContent: "center" },
  ciAvatarTxt: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.tint },
  ciTime: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.textTertiary },
  // Student
  streakCard: { marginHorizontal: 20, backgroundColor: `${C.tint}12`, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.borderGold, marginBottom: 24 },
  streakLeft: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  streakValue: { fontFamily: "Inter_700Bold", fontSize: 20, color: C.tint },
  streakLabel: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  streakWeek: { flexDirection: "row", gap: 8 },
  streakDay: { flex: 1, height: 32, borderRadius: 8, backgroundColor: C.surfaceElevated, alignItems: "center", justifyContent: "center" },
  streakDayTxt: { fontFamily: "Inter_600SemiBold", fontSize: 12, color: C.textTertiary },
  workoutCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: C.border, marginBottom: 24 },
  workoutHeader: { flexDirection: "row", alignItems: "flex-start", marginBottom: 10, gap: 12 },
  workoutName: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text, marginBottom: 3 },
  workoutProgress: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  workoutCircle: { width: 50, height: 50, borderRadius: 25, borderWidth: 2, borderColor: C.tint, alignItems: "center", justifyContent: "center" },
  workoutCircleTxt: { fontFamily: "Inter_700Bold", fontSize: 13, color: C.tint },
  workoutBar: { height: 4, backgroundColor: C.surfaceElevated, borderRadius: 2, marginBottom: 14, overflow: "hidden" },
  workoutBarFill: { height: 4, backgroundColor: C.tint, borderRadius: 2 },
  exerciseList: { gap: 0, marginBottom: 14 },
  exerciseRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 },
  exerciseCheck: { width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: C.border, alignItems: "center", justifyContent: "center" },
  exerciseCheckDone: { backgroundColor: C.tint, borderColor: C.tint },
  exerciseName: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.text },
  exerciseDone: { color: C.textTertiary, textDecorationLine: "line-through" },
  exerciseMeta: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary, marginTop: 1 },
  startBtn: { backgroundColor: C.tint, borderRadius: 12, paddingVertical: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  startBtnTxt: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.background },
  studentStats: { flexDirection: "row", paddingHorizontal: 16, gap: 10, marginBottom: 20 },
  statCard: { flex: 1, backgroundColor: C.surface, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: C.border, alignItems: "center", gap: 6 },
  statIcon: { width: 32, height: 32, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  statValue: { fontFamily: "Inter_700Bold", fontSize: 18 },
  statLabel: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary },
  evoCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border, marginBottom: 24 },
  evoTitle: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.text, marginBottom: 12 },
  evoChart: { flexDirection: "row", alignItems: "flex-end", gap: 6, height: 70 },
  evoCol: { flex: 1, alignItems: "center", gap: 4, justifyContent: "flex-end" },
  evoLabel: { fontFamily: "Inter_400Regular", fontSize: 9, color: C.textTertiary },
  prescCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border, marginBottom: 8 },
  prescHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  prescIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  prescName: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  prescMeta: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 2 },
  prescActive: { backgroundColor: `${C.success}20`, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  prescActiveTxt: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.success },
  prescStats: { flexDirection: "row" },
  prescStat: { flex: 1, alignItems: "center" },
  prescStatValue: { fontFamily: "Inter_700Bold", fontSize: 18, color: C.text },
  prescStatLabel: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary, marginTop: 2 },
});
