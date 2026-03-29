import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const C = Colors.dark;

const STUDENTS_DB: Record<string, {
  id: string; name: string; age: number; avatar: string;
  plan: string; adherence: number; goal: string; joinDate: string;
  height: string; weight: string; bf: string; email: string;
  checkins: number; lastCheckin: string; alert: boolean;
  prescriptions: { id: string; title: string; date: string; status: string }[];
  weeklyCheckins: number[];
}> = {
  "1": {
    id: "1", name: "Lucas Ferreira", age: 28, avatar: "LF",
    plan: "Hipertrofia", adherence: 92, goal: "Ganho de massa muscular",
    joinDate: "Jan 2024", height: "1,78m", weight: "82kg", bf: "14%",
    email: "lucas@email.com", checkins: 48, lastCheckin: "Hoje", alert: false,
    prescriptions: [
      { id: "p1", title: "Hipertrofia Upper/Lower", date: "15 Mar 2025", status: "Ativo" },
      { id: "p2", title: "Força Base — Ciclo 1", date: "Jan 2025", status: "Concluído" },
    ],
    weeklyCheckins: [3, 4, 3, 4, 4, 3, 4],
  },
  "2": {
    id: "2", name: "Mariana Costa", age: 34, avatar: "MC",
    plan: "Definição + Força", adherence: 78, goal: "Redução de gordura + força",
    joinDate: "Mar 2024", height: "1,65m", weight: "63kg", bf: "22%",
    email: "mariana@email.com", checkins: 32, lastCheckin: "Ontem", alert: false,
    prescriptions: [
      { id: "p3", title: "Definição Fullbody 3x", date: "10 Mar 2025", status: "Ativo" },
    ],
    weeklyCheckins: [2, 3, 2, 3, 4, 2, 3],
  },
};

const TAB_OPTIONS = ["Visão Geral", "Prescrições", "Check-ins", "Anamnese"];

export default function StudentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [tab, setTab] = useState("Visão Geral");

  const student = STUDENTS_DB[id ?? "1"] ?? STUDENTS_DB["1"];
  const adherenceColor = student.adherence >= 80 ? C.success : student.adherence >= 60 ? C.warning : C.danger;

  return (
    <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
      {/* Back */}
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Feather name="arrow-left" size={20} color={C.text} />
        <Text style={styles.backText}>Alunos</Text>
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Profile */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{student.avatar}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{student.name}</Text>
            <Text style={styles.planLabel}>{student.plan} · {student.age} anos</Text>
            <Text style={styles.goal}>{student.goal}</Text>
          </View>
          <Pressable style={styles.editBtn}>
            <Feather name="edit-2" size={16} color={C.textSecondary} />
          </Pressable>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          {[
            { label: "Adesão", value: `${student.adherence}%`, color: adherenceColor },
            { label: "Check-ins", value: String(student.checkins), color: C.tint },
            { label: "Desde", value: student.joinDate, color: C.textSecondary },
          ].map((s) => (
            <View key={s.label} style={styles.statBox}>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Biometrics */}
        <View style={styles.bioRow}>
          {[
            { icon: "maximize-2" as const, label: "Altura", value: student.height },
            { icon: "loader" as const, label: "Peso", value: student.weight },
            { icon: "percent" as const, label: "G. Corporal", value: student.bf },
          ].map((b) => (
            <View key={b.label} style={styles.bioCard}>
              <Feather name={b.icon} size={14} color={C.tint} />
              <Text style={styles.bioValue}>{b.value}</Text>
              <Text style={styles.bioLabel}>{b.label}</Text>
            </View>
          ))}
        </View>

        {/* Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsRow} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
          {TAB_OPTIONS.map((t) => (
            <Pressable
              key={t}
              style={[styles.tab, tab === t && styles.tabActive]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Content */}
        {tab === "Visão Geral" && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Adesão Semanal</Text>
            <View style={styles.weekBars}>
              {student.weeklyCheckins.map((v, i) => (
                <View key={i} style={styles.weekBarWrap}>
                  <View style={[styles.weekBar, { height: v * 14, backgroundColor: v >= 3 ? C.tint : v >= 2 ? C.warning : C.danger }]} />
                  <Text style={styles.weekBarLabel}>{["S","T","Q","Q","S","S","D"][i]}</Text>
                </View>
              ))}
            </View>
            <View style={styles.contactRow}>
              <Feather name="mail" size={14} color={C.textTertiary} />
              <Text style={styles.contactText}>{student.email}</Text>
            </View>
          </View>
        )}

        {tab === "Prescrições" && (
          <View style={styles.section}>
            {student.prescriptions.map((p) => (
              <View key={p.id} style={styles.prescriptionCard}>
                <View style={styles.prescriptionLeft}>
                  <Feather name="file-text" size={16} color={C.tint} />
                </View>
                <View style={styles.prescriptionBody}>
                  <Text style={styles.prescriptionTitle}>{p.title}</Text>
                  <Text style={styles.prescriptionDate}>{p.date}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: p.status === "Ativo" ? `${C.success}20` : `${C.textTertiary}20` }]}>
                  <Text style={[styles.statusText, { color: p.status === "Ativo" ? C.success : C.textTertiary }]}>{p.status}</Text>
                </View>
              </View>
            ))}
            <Pressable style={styles.newPrescBtn}>
              <Feather name="plus" size={16} color={C.tint} />
              <Text style={styles.newPrescText}>Nova Prescrição</Text>
            </Pressable>
          </View>
        )}

        {tab === "Check-ins" && (
          <View style={styles.section}>
            <Text style={styles.emptyInfo}>Último check-in: {student.lastCheckin}</Text>
            <Text style={styles.emptyInfo}>Total: {student.checkins} sessões registradas</Text>
          </View>
        )}

        {tab === "Anamnese" && (
          <View style={styles.section}>
            <Pressable style={styles.anamnesisBtn}>
              <Feather name="clipboard" size={16} color={C.tint} />
              <Text style={styles.anamnesisBtnText}>Ver Anamnese Completa</Text>
              <Feather name="chevron-right" size={16} color={C.tint} />
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  backBtn: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12, gap: 8 },
  backText: { fontFamily: "Inter_500Medium", fontSize: 16, color: C.text },
  profileCard: { flexDirection: "row", alignItems: "flex-start", marginHorizontal: 20, marginBottom: 16, gap: 14 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: `${C.tint}25`, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: C.borderGold },
  avatarText: { fontFamily: "Inter_700Bold", fontSize: 20, color: C.tint },
  profileInfo: { flex: 1 },
  name: { fontFamily: "Inter_700Bold", fontSize: 20, color: C.text, letterSpacing: -0.3 },
  planLabel: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.tint, marginTop: 2 },
  goal: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 4 },
  editBtn: { padding: 8 },
  statsRow: { flexDirection: "row", marginHorizontal: 20, marginBottom: 12, backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.border, overflow: "hidden" },
  statBox: { flex: 1, alignItems: "center", padding: 14 },
  statValue: { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: -0.3 },
  statLabel: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary, marginTop: 2 },
  bioRow: { flexDirection: "row", marginHorizontal: 20, gap: 10, marginBottom: 20 },
  bioCard: { flex: 1, backgroundColor: C.surface, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: C.border, alignItems: "center", gap: 4 },
  bioValue: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  bioLabel: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary },
  tabsRow: { marginBottom: 16 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border },
  tabActive: { backgroundColor: C.tint, borderColor: C.tint },
  tabText: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.textSecondary },
  tabTextActive: { color: C.background },
  section: { paddingHorizontal: 20 },
  sectionTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text, marginBottom: 12 },
  weekBars: { flexDirection: "row", alignItems: "flex-end", gap: 8, height: 60, marginBottom: 16 },
  weekBarWrap: { flex: 1, alignItems: "center", gap: 4, justifyContent: "flex-end" },
  weekBar: { width: "100%", borderRadius: 4 },
  weekBarLabel: { fontFamily: "Inter_400Regular", fontSize: 10, color: C.textTertiary },
  contactRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  contactText: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary },
  prescriptionCard: { flexDirection: "row", alignItems: "center", backgroundColor: C.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: C.border, marginBottom: 10, gap: 12 },
  prescriptionLeft: { width: 36, height: 36, borderRadius: 10, backgroundColor: `${C.tint}18`, alignItems: "center", justifyContent: "center" },
  prescriptionBody: { flex: 1 },
  prescriptionTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  prescriptionDate: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  statusText: { fontFamily: "Inter_600SemiBold", fontSize: 12 },
  newPrescBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderWidth: 1, borderColor: C.borderGold, borderRadius: 14, padding: 14, marginTop: 4, borderStyle: "dashed" },
  newPrescText: { fontFamily: "Inter_500Medium", fontSize: 14, color: C.tint },
  emptyInfo: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textSecondary, marginBottom: 8 },
  anamnesisBtn: { flexDirection: "row", alignItems: "center", backgroundColor: C.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: C.border, gap: 12 },
  anamnesisBtnText: { flex: 1, fontFamily: "Inter_500Medium", fontSize: 14, color: C.tint },
});
