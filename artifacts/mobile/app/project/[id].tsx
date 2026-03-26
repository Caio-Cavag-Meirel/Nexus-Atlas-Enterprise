import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const C = Colors.dark;

const PROJECTS: Record<string, { name: string; description: string; status: string; progress: number; members: number; dueDate: string; tag: string }> = {
  "1": { name: "NEXUS Core Platform", description: "Enterprise infrastructure overhaul and cloud migration. Full modernization of legacy systems to a cloud-native architecture.", status: "active", progress: 68, members: 12, dueDate: "Apr 30", tag: "Infrastructure" },
  "2": { name: "Atlas Brand Identity", description: "Global brand system redesign and asset library. Unified visual language across all touchpoints.", status: "review", progress: 92, members: 6, dueDate: "Mar 28", tag: "Design" },
  "3": { name: "AI Pipeline v2", description: "Next-gen machine learning data pipeline architecture for real-time inference and model serving.", status: "active", progress: 45, members: 8, dueDate: "May 15", tag: "Engineering" },
  "4": { name: "Enterprise SSO", description: "Single sign-on integration across all product surfaces using SAML 2.0 and OIDC.", status: "complete", progress: 100, members: 4, dueDate: "Mar 10", tag: "Security" },
  "5": { name: "Q2 Marketing Push", description: "Multi-channel campaign launch for enterprise segment with ABM targeting.", status: "paused", progress: 30, members: 5, dueDate: "Jun 1", tag: "Marketing" },
  "6": { name: "Compliance Audit", description: "SOC2 Type II certification and audit preparation for enterprise customers.", status: "active", progress: 55, members: 3, dueDate: "May 30", tag: "Compliance" },
};

export default function ProjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const project = PROJECTS[id ?? "1"] ?? PROJECTS["1"];
  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={20} color={C.text} />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>{project.name}</Text>
        <View style={{ width: 36 }} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}>
        <View style={styles.card}>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.desc}>{project.description}</Text>
        </View>
        <View style={styles.row}>
          <View style={[styles.card, { flex: 1 }]}>
            <Text style={styles.label}>Progress</Text>
            <Text style={styles.bigVal}>{project.progress}%</Text>
          </View>
          <View style={[styles.card, { flex: 1 }]}>
            <Text style={styles.label}>Members</Text>
            <Text style={styles.bigVal}>{project.members}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={[styles.card, { flex: 1 }]}>
            <Text style={styles.label}>Due Date</Text>
            <Text style={styles.bigVal}>{project.dueDate}</Text>
          </View>
          <View style={[styles.card, { flex: 1 }]}>
            <Text style={styles.label}>Tag</Text>
            <Text style={styles.bigVal}>{project.tag}</Text>
          </View>
        </View>
        <View style={styles.progressCard}>
          <Text style={styles.label}>Completion</Text>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${project.progress}%` as any, backgroundColor: project.progress === 100 ? C.success : C.tint }]} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: C.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.text, flex: 1, textAlign: "center", marginHorizontal: 8 },
  card: { backgroundColor: C.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: C.border },
  row: { flexDirection: "row", gap: 12 },
  label: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textTertiary, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 },
  desc: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textSecondary, lineHeight: 20 },
  bigVal: { fontFamily: "Inter_700Bold", fontSize: 22, color: C.text },
  progressCard: { backgroundColor: C.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: C.border, gap: 12 },
  track: { height: 6, backgroundColor: C.border, borderRadius: 3, overflow: "hidden" },
  fill: { height: 6, borderRadius: 3 },
});
