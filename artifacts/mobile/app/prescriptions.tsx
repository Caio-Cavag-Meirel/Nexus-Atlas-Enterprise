import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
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

const PRESCRIPTIONS = [
  { id: "p1", student: "Lucas Ferreira", title: "Hipertrofia Upper/Lower", phase: "Fase 2 — Acumulação", sessions: 4, weeks: 8, startDate: "15 Mar 2025", status: "active", adherence: 92, nextReview: "5 dias" },
  { id: "p2", student: "Mariana Costa", title: "Definição + Força Fullbody", phase: "Fase 1 — Base", sessions: 3, weeks: 6, startDate: "10 Mar 2025", status: "active", adherence: 78, nextReview: "12 dias" },
  { id: "p3", student: "Ana Paula Lima", title: "Reabilitação Lombar", phase: "Fase 3 — Retorno", sessions: 3, weeks: 4, startDate: "1 Mar 2025", status: "active", adherence: 88, nextReview: "Amanhã" },
  { id: "p4", student: "Bruno Mendes", title: "Performance Atlética", phase: "Fase 4 — Pico", sessions: 5, weeks: 10, startDate: "20 Fev 2025", status: "active", adherence: 95, nextReview: "8 dias" },
  { id: "p5", student: "Diego Alves", title: "Manutenção — Off-season", phase: "Fase 1 — Manutenção", sessions: 3, weeks: 6, startDate: "5 Fev 2025", status: "review", adherence: 82, nextReview: "Hoje" },
  { id: "p6", student: "Rafael Souza", title: "Iniciante — Adaptação", phase: "Fase 1 — Adaptação", sessions: 3, weeks: 4, startDate: "1 Fev 2025", status: "alert", adherence: 45, nextReview: "Atrasado" },
  { id: "p7", student: "Fernanda Rocha", title: "Hipertrofia — Ciclo 1", phase: "Completo", sessions: 4, weeks: 8, startDate: "Out 2024", status: "completed", adherence: 80, nextReview: "—" },
];

const FILTERS = ["Todas", "Ativas", "Revisar", "Alertas", "Concluídas"];

const STATUS_CONFIG = {
  active: { label: "Ativa", color: C.success },
  review: { label: "Revisar", color: C.warning },
  alert: { label: "Alerta", color: C.danger },
  completed: { label: "Concluída", color: C.textTertiary },
};

function PrescriptionCard({ p }: { p: typeof PRESCRIPTIONS[0] }) {
  const sc = STATUS_CONFIG[p.status as keyof typeof STATUS_CONFIG];
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
      onPress={() => {}}
    >
      <View style={styles.cardHeader}>
        <View style={styles.studentInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{p.student.split(" ").map(n => n[0]).join("").slice(0,2)}</Text>
          </View>
          <View>
            <Text style={styles.studentName}>{p.student}</Text>
            <Text style={styles.phaseTxt}>{p.phase}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${sc.color}20` }]}>
          <Text style={[styles.statusText, { color: sc.color }]}>{sc.label}</Text>
        </View>
      </View>
      <Text style={styles.prescTitle}>{p.title}</Text>
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Feather name="calendar" size={11} color={C.textTertiary} />
          <Text style={styles.metaTxt}>{p.sessions}x/sem · {p.weeks} semanas</Text>
        </View>
        <View style={styles.metaItem}>
          <Feather name="clock" size={11} color={C.textTertiary} />
          <Text style={styles.metaTxt}>Revisão: {p.nextReview}</Text>
        </View>
      </View>
      <View style={styles.adherenceRow}>
        <View style={styles.adhBarBg}>
          <View style={[styles.adhBarFill, { width: `${p.adherence}%` as any, backgroundColor: p.adherence >= 80 ? C.success : p.adherence >= 60 ? C.warning : C.danger }]} />
        </View>
        <Text style={[styles.adhPct, { color: p.adherence >= 80 ? C.success : p.adherence >= 60 ? C.warning : C.danger }]}>{p.adherence}%</Text>
      </View>
    </Pressable>
  );
}

export default function PrescriptionsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [filter, setFilter] = useState("Todas");

  const filtered = PRESCRIPTIONS.filter(p => {
    if (filter === "Todas") return true;
    if (filter === "Ativas") return p.status === "active";
    if (filter === "Revisar") return p.status === "review";
    if (filter === "Alertas") return p.status === "alert";
    if (filter === "Concluídas") return p.status === "completed";
    return true;
  });

  return (
    <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Feather name="arrow-left" size={20} color={C.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Prescrições</Text>
          <Text style={styles.subtitle}>{PRESCRIPTIONS.filter(p => p.status === "active").length} ativas · {PRESCRIPTIONS.filter(p => p.status === "alert").length} alertas</Text>
        </View>
        <Pressable style={styles.newBtn}>
          <Feather name="plus" size={18} color={C.background} />
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {FILTERS.map(f => (
          <Pressable key={f} style={[styles.chip, filter === f && styles.chipActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.chipTxt, filter === f && styles.chipTxtActive]}>{f}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={p => p.id}
        renderItem={({ item }) => <PrescriptionCard p={item} />}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 12, paddingTop: 8, gap: 12 },
  back: { padding: 4 },
  title: { fontFamily: "Inter_700Bold", fontSize: 24, color: C.text, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  newBtn: { width: 38, height: 38, borderRadius: 11, backgroundColor: C.tint, alignItems: "center", justifyContent: "center" },
  filterRow: { marginBottom: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border },
  chipActive: { backgroundColor: C.tint, borderColor: C.tint },
  chipTxt: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.textSecondary },
  chipTxtActive: { color: C.background },
  card: { backgroundColor: C.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  studentInfo: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: `${C.tint}25`, alignItems: "center", justifyContent: "center" },
  avatarText: { fontFamily: "Inter_600SemiBold", fontSize: 12, color: C.tint },
  studentName: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.text },
  phaseTxt: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textSecondary, marginTop: 1 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  statusText: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  prescTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text, marginBottom: 8 },
  metaRow: { flexDirection: "row", gap: 16, marginBottom: 10 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaTxt: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary },
  adherenceRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  adhBarBg: { flex: 1, height: 4, backgroundColor: C.surfaceElevated, borderRadius: 2 },
  adhBarFill: { height: 4, borderRadius: 2 },
  adhPct: { fontFamily: "Inter_600SemiBold", fontSize: 12, width: 36, textAlign: "right" },
});
