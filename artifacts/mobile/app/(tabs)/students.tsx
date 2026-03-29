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
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import Colors from "@/constants/colors";

const C = Colors.dark;

const STUDENTS = [
  { id: "1", name: "Lucas Ferreira", age: 28, plan: "Hipertrofia", adherence: 92, status: "active", lastCheckin: "Hoje", avatar: "LF", alert: false },
  { id: "2", name: "Mariana Costa", age: 34, plan: "Definição + Força", adherence: 78, status: "active", lastCheckin: "Ontem", avatar: "MC", alert: false },
  { id: "3", name: "Rafael Souza", age: 22, plan: "Iniciante", adherence: 45, status: "active", lastCheckin: "3 dias", avatar: "RS", alert: true },
  { id: "4", name: "Ana Paula Lima", age: 41, plan: "Reabilitação", adherence: 88, status: "active", lastCheckin: "Hoje", avatar: "AL", alert: false },
  { id: "5", name: "Bruno Mendes", age: 30, plan: "Performance", adherence: 95, status: "active", lastCheckin: "Hoje", avatar: "BM", alert: false },
  { id: "6", name: "Camila Torres", age: 26, plan: "Emagrecimento", adherence: 61, status: "active", lastCheckin: "2 dias", avatar: "CT", alert: true },
  { id: "7", name: "Diego Alves", age: 38, plan: "Manutenção", adherence: 82, status: "active", lastCheckin: "Ontem", avatar: "DA", alert: false },
  { id: "8", name: "Fernanda Rocha", age: 29, plan: "Hipertrofia", adherence: 73, status: "paused", lastCheckin: "1 semana", avatar: "FR", alert: true },
];

const FILTERS = ["Todos", "Ativos", "Alertas", "Inativos"];

function AdherenceBar({ value }: { value: number }) {
  const color = value >= 80 ? C.success : value >= 60 ? C.warning : C.danger;
  return (
    <View style={styles.adhBarBg}>
      <View style={[styles.adhBarFill, { width: `${value}%` as any, backgroundColor: color }]} />
    </View>
  );
}

function StudentCard({ student }: { student: typeof STUDENTS[0] }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
      onPress={() => router.push(`/student/${student.id}`)}
    >
      <View style={styles.cardLeft}>
        <View style={[styles.avatar, student.alert && styles.avatarAlert]}>
          <Text style={styles.avatarText}>{student.avatar}</Text>
        </View>
        {student.alert && <View style={styles.alertDot} />}
      </View>
      <View style={styles.cardBody}>
        <View style={styles.cardRow}>
          <Text style={styles.studentName}>{student.name}</Text>
          <Text style={[styles.adherencePct, { color: student.adherence >= 80 ? C.success : student.adherence >= 60 ? C.warning : C.danger }]}>
            {student.adherence}%
          </Text>
        </View>
        <Text style={styles.planLabel}>{student.plan}</Text>
        <AdherenceBar value={student.adherence} />
        <View style={styles.cardMeta}>
          <Feather name="clock" size={11} color={C.textTertiary} />
          <Text style={styles.metaText}>Último check-in: {student.lastCheckin}</Text>
        </View>
      </View>
      <Feather name="chevron-right" size={16} color={C.textTertiary} style={{ marginLeft: 4 }} />
    </Pressable>
  );
}

export default function StudentsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");

  const filtered = STUDENTS.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "Todos" ||
      (filter === "Ativos" && s.status === "active" && !s.alert) ||
      (filter === "Alertas" && s.alert) ||
      (filter === "Inativos" && s.status === "paused");
    return matchSearch && matchFilter;
  });

  const isWeb = Platform.OS === "web";

  return (
    <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Alunos</Text>
          <Text style={styles.subtitle}>{STUDENTS.filter(s => s.status === "active").length} ativos · {STUDENTS.filter(s => s.alert).length} com alerta</Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.8 }]}
          onPress={() => {}}
        >
          <Feather name="user-plus" size={16} color={C.background} />
        </Pressable>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <Feather name="search" size={16} color={C.textTertiary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar aluno..."
          placeholderTextColor={C.textTertiary}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch("")}>
            <Feather name="x" size={16} color={C.textTertiary} />
          </Pressable>
        )}
      </View>

      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => <StudentCard student={item} />}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: tabBarHeight + 20, paddingTop: 8 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="users" size={40} color={C.textTertiary} />
            <Text style={styles.emptyText}>Nenhum aluno encontrado</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 16, paddingTop: 8 },
  title: { fontFamily: "Inter_700Bold", fontSize: 28, color: C.text, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, marginTop: 2 },
  addBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: C.tint, alignItems: "center", justifyContent: "center" },
  searchRow: { flexDirection: "row", alignItems: "center", marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: C.border, marginBottom: 12 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontFamily: "Inter_400Regular", fontSize: 14, color: C.text },
  filterRow: { marginBottom: 8 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border },
  filterChipActive: { backgroundColor: C.tint, borderColor: C.tint },
  filterText: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.textSecondary },
  filterTextActive: { color: C.background },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: C.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border },
  cardLeft: { position: "relative", marginRight: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: `${C.tint}30`, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: C.borderGold },
  avatarAlert: { borderColor: C.warning },
  avatarText: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.tint },
  alertDot: { position: "absolute", top: 0, right: 0, width: 10, height: 10, borderRadius: 5, backgroundColor: C.warning, borderWidth: 2, borderColor: C.background },
  cardBody: { flex: 1 },
  cardRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 2 },
  studentName: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  adherencePct: { fontFamily: "Inter_700Bold", fontSize: 13 },
  planLabel: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginBottom: 6 },
  adhBarBg: { height: 4, backgroundColor: C.surfaceElevated, borderRadius: 2, marginBottom: 6 },
  adhBarFill: { height: 4, borderRadius: 2 },
  cardMeta: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textTertiary },
});
