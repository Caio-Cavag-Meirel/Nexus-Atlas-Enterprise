import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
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
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import Colors from "@/constants/colors";

const C = Colors.dark;

const SCAN_MODES = [
  { id: "movement", icon: "activity" as const, label: "Movimento", desc: "Análise de padrão de movimento e qualidade técnica", color: C.tint },
  { id: "posture", icon: "user" as const, label: "Postura", desc: "Avaliação postural e desvios anatômicos", color: "#6C8EF5" },
  { id: "body", icon: "layers" as const, label: "Composição", desc: "Estimativa visual de composição corporal", color: C.success },
  { id: "rpe", icon: "zap" as const, label: "RPE/RIR", desc: "Calibração de esforço percebido com IA", color: C.warning },
];

const RECENT_SCANS = [
  { id: "1", student: "Lucas Ferreira", type: "Movimento", date: "Hoje, 10:30", result: "Boa técnica — atenção ao joelho direito no agachamento", score: 87 },
  { id: "2", student: "Mariana Costa", type: "Postura", date: "Ontem, 15:00", result: "Hiperlordose lombar moderada identificada", score: 72 },
  { id: "3", student: "Ana Paula Lima", type: "Composição", date: "3 dias atrás", result: "Redução estimada de 1.2% de gordura corporal", score: 94 },
];

function ScanModeCard({ mode, onPress }: { mode: typeof SCAN_MODES[0]; onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.modeCard, pressed && { opacity: 0.85 }]}
      onPress={onPress}
    >
      <View style={[styles.modeIcon, { backgroundColor: `${mode.color}20`, borderColor: mode.color + "40" }]}>
        <Feather name={mode.icon} size={22} color={mode.color} />
      </View>
      <View style={styles.modeBody}>
        <Text style={styles.modeLabel}>{mode.label}</Text>
        <Text style={styles.modeDesc}>{mode.desc}</Text>
      </View>
      <Feather name="chevron-right" size={16} color={C.textTertiary} />
    </Pressable>
  );
}

function RecentScanCard({ scan }: { scan: typeof RECENT_SCANS[0] }) {
  const scoreColor = scan.score >= 85 ? C.success : scan.score >= 70 ? C.warning : C.danger;
  return (
    <View style={styles.recentCard}>
      <View style={styles.recentHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.recentStudent}>{scan.student}</Text>
          <Text style={styles.recentMeta}>{scan.type} · {scan.date}</Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: `${scoreColor}20` }]}>
          <Text style={[styles.scoreText, { color: scoreColor }]}>{scan.score}</Text>
        </View>
      </View>
      <Text style={styles.recentResult}>{scan.result}</Text>
    </View>
  );
}

export default function ScannerScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const [scanning, setScanning] = useState(false);
  const isWeb = Platform.OS === "web";

  const startScan = (mode: typeof SCAN_MODES[0]) => {
    setScanning(true);
    setTimeout(() => setScanning(false), 2000);
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: tabBarHeight + 20 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Scanner</Text>
        <Text style={styles.subtitle}>Análise inteligente por IA</Text>
      </View>

      {/* Camera Preview Area */}
      <View style={styles.cameraArea}>
        {scanning ? (
          <View style={styles.scanningOverlay}>
            <View style={styles.scanLine} />
            <Text style={styles.scanningText}>Analisando...</Text>
          </View>
        ) : (
          <>
            <View style={styles.cameraCornerTL} />
            <View style={styles.cameraCornerTR} />
            <View style={styles.cameraCornerBL} />
            <View style={styles.cameraCornerBR} />
            <View style={styles.cameraCenter}>
              <Feather name="camera" size={36} color={C.tint} />
              <Text style={styles.cameraHint}>Selecione um modo abaixo</Text>
              <Text style={styles.cameraSubHint}>ou use a câmera para análise em tempo real</Text>
            </View>
          </>
        )}
      </View>

      {/* Scan Modes */}
      <Text style={styles.sectionLabel}>MODOS DE ANÁLISE</Text>
      <View style={styles.modesContainer}>
        {SCAN_MODES.map((mode) => (
          <ScanModeCard key={mode.id} mode={mode} onPress={() => startScan(mode)} />
        ))}
      </View>

      {/* Recent Scans */}
      <View style={styles.recentHeader2}>
        <Text style={styles.sectionLabel}>ANÁLISES RECENTES</Text>
        <Pressable>
          <Text style={styles.viewAll}>Ver todos</Text>
        </Pressable>
      </View>
      {RECENT_SCANS.map((scan) => (
        <RecentScanCard key={scan.id} scan={scan} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { paddingHorizontal: 20, paddingBottom: 16, paddingTop: 8 },
  title: { fontFamily: "Inter_700Bold", fontSize: 28, color: C.text, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, marginTop: 2 },
  cameraArea: { marginHorizontal: 20, height: 200, backgroundColor: C.surface, borderRadius: 20, borderWidth: 1, borderColor: C.border, marginBottom: 24, overflow: "hidden", alignItems: "center", justifyContent: "center", position: "relative" },
  cameraCornerTL: { position: "absolute", top: 16, left: 16, width: 24, height: 24, borderTopWidth: 2, borderLeftWidth: 2, borderColor: C.tint, borderRadius: 4 },
  cameraCornerTR: { position: "absolute", top: 16, right: 16, width: 24, height: 24, borderTopWidth: 2, borderRightWidth: 2, borderColor: C.tint, borderRadius: 4 },
  cameraCornerBL: { position: "absolute", bottom: 16, left: 16, width: 24, height: 24, borderBottomWidth: 2, borderLeftWidth: 2, borderColor: C.tint, borderRadius: 4 },
  cameraCornerBR: { position: "absolute", bottom: 16, right: 16, width: 24, height: 24, borderBottomWidth: 2, borderRightWidth: 2, borderColor: C.tint, borderRadius: 4 },
  cameraCenter: { alignItems: "center", gap: 8 },
  cameraHint: { fontFamily: "Inter_500Medium", fontSize: 14, color: C.textSecondary },
  cameraSubHint: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textTertiary, textAlign: "center", paddingHorizontal: 24 },
  scanningOverlay: { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", gap: 12 } as any,
  scanLine: { position: "absolute", top: "50%", left: 0, right: 0, height: 2, backgroundColor: C.tint, opacity: 0.8 },
  scanningText: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.tint },
  sectionLabel: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.textTertiary, letterSpacing: 1.2, textTransform: "uppercase", marginHorizontal: 20, marginBottom: 12 },
  modesContainer: { marginHorizontal: 20, gap: 10, marginBottom: 24 },
  modeCard: { flexDirection: "row", alignItems: "center", backgroundColor: C.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border, gap: 14 },
  modeIcon: { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center", borderWidth: 1 },
  modeBody: { flex: 1 },
  modeLabel: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text, marginBottom: 2 },
  modeDesc: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  recentHeader2: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  viewAll: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.tint, marginRight: 20 },
  recentCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.border, marginBottom: 10 },
  recentHeader: { flexDirection: "row", alignItems: "flex-start", marginBottom: 8 },
  recentStudent: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text },
  recentMeta: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 2 },
  scoreBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  scoreText: { fontFamily: "Inter_700Bold", fontSize: 14 },
  recentResult: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.text, lineHeight: 18 },
});
