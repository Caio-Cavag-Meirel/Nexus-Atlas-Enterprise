import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { router } from "expo-router";

import Colors from "@/constants/colors";

const C = Colors.dark;

type Project = {
  id: string;
  name: string;
  description: string;
  status: "active" | "review" | "complete" | "paused";
  progress: number;
  members: number;
  dueDate: string;
  tag: string;
};

const PROJECTS: Project[] = [
  {
    id: "1",
    name: "NEXUS Core Platform",
    description: "Enterprise infrastructure overhaul and cloud migration",
    status: "active",
    progress: 68,
    members: 12,
    dueDate: "Apr 30",
    tag: "Infrastructure",
  },
  {
    id: "2",
    name: "Atlas Brand Identity",
    description: "Global brand system redesign and asset library",
    status: "review",
    progress: 92,
    members: 6,
    dueDate: "Mar 28",
    tag: "Design",
  },
  {
    id: "3",
    name: "AI Pipeline v2",
    description: "Next-gen machine learning data pipeline architecture",
    status: "active",
    progress: 45,
    members: 8,
    dueDate: "May 15",
    tag: "Engineering",
  },
  {
    id: "4",
    name: "Enterprise SSO",
    description: "Single sign-on integration across all product surfaces",
    status: "complete",
    progress: 100,
    members: 4,
    dueDate: "Mar 10",
    tag: "Security",
  },
  {
    id: "5",
    name: "Q2 Marketing Push",
    description: "Multi-channel campaign launch for enterprise segment",
    status: "paused",
    progress: 30,
    members: 5,
    dueDate: "Jun 1",
    tag: "Marketing",
  },
  {
    id: "6",
    name: "Compliance Audit",
    description: "SOC2 Type II certification and audit preparation",
    status: "active",
    progress: 55,
    members: 3,
    dueDate: "May 30",
    tag: "Compliance",
  },
];

const STATUS_CONFIG = {
  active: { label: "Active", color: C.tint, bg: `${C.tint}20` },
  review: { label: "In Review", color: C.warning, bg: `${C.warning}20` },
  complete: { label: "Complete", color: C.success, bg: `${C.success}20` },
  paused: { label: "Paused", color: C.textTertiary, bg: `${C.border}` },
};

function ProgressBar({ value }: { value: number }) {
  const color = value === 100 ? C.success : value > 70 ? C.tint : value > 40 ? C.warning : C.accent;
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${value}%` as any, backgroundColor: color }]} />
    </View>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const status = STATUS_CONFIG[project.status];
  return (
    <Pressable
      style={({ pressed }) => [styles.projectCard, pressed && styles.cardPressed]}
      onPress={() => router.push({ pathname: "/project/[id]", params: { id: project.id } })}
    >
      <View style={styles.cardTopRow}>
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
        <View style={styles.tagBadge}>
          <Text style={styles.tagText}>{project.tag}</Text>
        </View>
      </View>
      <Text style={styles.projectName}>{project.name}</Text>
      <Text style={styles.projectDesc} numberOfLines={2}>{project.description}</Text>
      <ProgressBar value={project.progress} />
      <View style={styles.cardFooter}>
        <View style={styles.footerLeft}>
          <Feather name="users" size={12} color={C.textTertiary} />
          <Text style={styles.footerText}>{project.members}</Text>
          <View style={styles.footerDot} />
          <Feather name="calendar" size={12} color={C.textTertiary} />
          <Text style={styles.footerText}>{project.dueDate}</Text>
        </View>
        <Text style={styles.progressText}>{project.progress}%</Text>
      </View>
    </Pressable>
  );
}

export default function ProjectsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : tabBarHeight;

  const filters = ["all", "active", "review", "complete", "paused"];
  const filtered = PROJECTS.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || p.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Projects</Text>
        <Pressable style={styles.addBtn}>
          <Feather name="plus" size={20} color={C.background} />
        </Pressable>
      </View>

      <View style={styles.searchBar}>
        <Feather name="search" size={16} color={C.textTertiary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search projects..."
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

      <FlatList
        data={[null]}
        renderItem={() => (
          <>
            <View style={styles.filterRow}>
              {filters.map((f) => (
                <Pressable
                  key={f}
                  onPress={() => setFilter(f)}
                  style={[styles.filterChip, filter === f && styles.filterChipActive]}
                >
                  <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
            {filtered.length === 0 ? (
              <View style={styles.emptyState}>
                <Feather name="folder" size={40} color={C.textTertiary} />
                <Text style={styles.emptyTitle}>No projects found</Text>
                <Text style={styles.emptyDesc}>Try a different search or filter</Text>
              </View>
            ) : (
              <View style={{ gap: 12, paddingHorizontal: 20 }}>
                {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
              </View>
            )}
          </>
        )}
        keyExtractor={() => "root"}
        contentContainerStyle={{ paddingBottom: bottomPad + 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: { fontFamily: "Inter_700Bold", fontSize: 28, color: C.text, letterSpacing: -0.5 },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: C.tint,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 20,
    backgroundColor: C.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: C.text,
    padding: 0,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 20,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },
  filterChipActive: { backgroundColor: C.tint, borderColor: C.tint },
  filterText: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.textSecondary },
  filterTextActive: { color: "#fff" },
  projectCard: {
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
    gap: 10,
  },
  cardPressed: { opacity: 0.75 },
  cardTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: C.surfaceHigh,
  },
  tagText: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textSecondary },
  projectName: { fontFamily: "Inter_700Bold", fontSize: 16, color: C.text, letterSpacing: -0.3 },
  projectDesc: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, lineHeight: 18 },
  progressTrack: {
    height: 4,
    backgroundColor: C.border,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: { height: 4, borderRadius: 2 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  footerLeft: { flexDirection: "row", alignItems: "center", gap: 4 },
  footerText: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textTertiary },
  footerDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: C.textTertiary },
  progressText: { fontFamily: "Inter_600SemiBold", fontSize: 12, color: C.textSecondary },
  emptyState: { alignItems: "center", paddingVertical: 60, gap: 8 },
  emptyTitle: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.textSecondary },
  emptyDesc: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textTertiary },
});
