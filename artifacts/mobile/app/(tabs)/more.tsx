import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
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
import { useAuth } from "@/context/auth";

const C = Colors.dark;

const MODULES = [
  {
    section: "GESTÃO PROFISSIONAL",
    items: [
      { id: "prescriptions", icon: "file-text" as const, label: "Prescrições", desc: "Planos ativos e histórico", color: C.tint, badge: "3" },
      { id: "anamnesis", icon: "clipboard" as const, label: "Anamneses", desc: "Fichas e avaliações", color: "#6C8EF5" },
      { id: "checkins", icon: "check-circle" as const, label: "Check-ins", desc: "Registros de treino", color: C.success },
      { id: "training", icon: "layers" as const, label: "Programas", desc: "Templates e periodização", color: "#F59E0B" },
    ],
  },
  {
    section: "CONHECIMENTO",
    items: [
      { id: "library", icon: "book-open" as const, label: "Biblioteca", desc: "Conteúdo técnico e acadêmico", color: "#8B5CF6" },
      { id: "lab", icon: "cpu" as const, label: "Nexus Lab", desc: "Calculadoras e ciência aplicada", color: "#EC4899" },
      { id: "academic", icon: "award" as const, label: "Acadêmico", desc: "Pesquisas e artigos científicos", color: "#06B6D4" },
      { id: "performance", icon: "trending-up" as const, label: "Performance", desc: "Análises e métricas avançadas", color: C.tint },
    ],
  },
  {
    section: "SISTEMA",
    items: [
      { id: "billing", icon: "credit-card" as const, label: "Plano & Billing", desc: "Assinatura e pagamentos", color: "#F59E0B" },
      { id: "analytics", icon: "bar-chart-2" as const, label: "Analytics", desc: "Relatórios e dados", color: "#6C8EF5" },
      { id: "settings", icon: "settings" as const, label: "Configurações", desc: "Perfil e preferências", color: C.textSecondary },
    ],
  },
];

const PLAN_COLORS: Record<string, string> = {
  "Vitalício Nexus Atlas": C.tint,
  "Pro Anual": "#6C8EF5",
  "Pro Mensal": "#6C8EF5",
  "Free": C.textSecondary,
};

function ModuleCard({ item }: { item: typeof MODULES[0]["items"][0] }) {
  const navigate = () => {
    const routes: Record<string, string> = {
      settings: "/(tabs)/settings",
      analytics: "/(tabs)/analytics",
      prescriptions: "/prescriptions",
      library: "/library",
      lab: "/lab",
      billing: "/billing",
      checkins: "/(tabs)/students",
      anamnesis: "/(tabs)/students",
      training: "/(tabs)/students",
      academic: "/library",
      performance: "/(tabs)/analytics",
    };
    const route = routes[item.id];
    if (route) router.push(route as any);
  };

  return (
    <Pressable
      style={({ pressed }) => [styles.moduleCard, pressed && { opacity: 0.85 }]}
      onPress={navigate}
    >
      <View style={[styles.moduleIcon, { backgroundColor: `${item.color}18` }]}>
        <Feather name={item.icon} size={20} color={item.color} />
      </View>
      <View style={styles.moduleBody}>
        <Text style={styles.moduleLabel}>{item.label}</Text>
        <Text style={styles.moduleDesc}>{item.desc}</Text>
      </View>
      {item.badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>
      )}
      <Feather name="chevron-right" size={15} color={C.textTertiary} />
    </Pressable>
  );
}

export default function MoreScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { user, logout } = useAuth();
  const isWeb = Platform.OS === "web";

  const planColor = PLAN_COLORS[user?.plan ?? ""] ?? C.tint;

  return (
    <ScrollView
      style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: tabBarHeight + (isWeb ? 34 : 20) }}
    >
      {/* Profile card */}
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>{(user?.name ?? "A").charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{user?.name ?? "Admin"}</Text>
          <Text style={styles.profileEmail}>{user?.email}</Text>
          <View style={[styles.planBadge, { backgroundColor: `${planColor}20`, borderColor: `${planColor}50` }]}>
            <Feather name="star" size={10} color={planColor} />
            <Text style={[styles.planText, { color: planColor }]}>{user?.plan}</Text>
          </View>
        </View>
        <Pressable
          style={({ pressed }) => [styles.editBtn, pressed && { opacity: 0.7 }]}
          onPress={() => router.push("/(tabs)/settings")}
        >
          <Feather name="edit-2" size={15} color={C.textSecondary} />
        </Pressable>
      </View>

      {/* Modules by section */}
      {MODULES.map((section) => (
        <View key={section.section}>
          <Text style={styles.sectionLabel}>{section.section}</Text>
          <View style={styles.sectionBlock}>
            {section.items.map((item, idx) => (
              <View key={item.id}>
                <ModuleCard item={item} />
                {idx < section.items.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* Logout */}
      <Pressable
        style={({ pressed }) => [styles.logoutBtn, pressed && { opacity: 0.75 }]}
        onPress={logout}
      >
        <Feather name="log-out" size={16} color={C.danger} />
        <Text style={styles.logoutText}>Sair da conta</Text>
      </Pressable>

      <Text style={styles.version}>NEXUS Atlas Enterprise · v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  profileCard: { flexDirection: "row", alignItems: "center", marginHorizontal: 20, marginTop: 8, marginBottom: 24, backgroundColor: C.surface, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: C.borderGold, gap: 14 },
  profileAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: C.tint, alignItems: "center", justifyContent: "center" },
  profileAvatarText: { fontFamily: "Inter_700Bold", fontSize: 20, color: C.background },
  profileInfo: { flex: 1, gap: 2 },
  profileName: { fontFamily: "Inter_600SemiBold", fontSize: 15, color: C.text },
  profileEmail: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  planBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, borderWidth: 1, alignSelf: "flex-start", marginTop: 4 },
  planText: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  editBtn: { padding: 8 },
  sectionLabel: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.textTertiary, letterSpacing: 1.2, textTransform: "uppercase", marginHorizontal: 20, marginBottom: 8 },
  sectionBlock: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 16, borderWidth: 1, borderColor: C.border, overflow: "hidden", marginBottom: 20 },
  moduleCard: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  moduleIcon: { width: 38, height: 38, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  moduleBody: { flex: 1 },
  moduleLabel: { fontFamily: "Inter_500Medium", fontSize: 14, color: C.text },
  moduleDesc: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  badge: { backgroundColor: C.tint, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2, marginRight: 4 },
  badgeText: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.background },
  divider: { height: 1, backgroundColor: C.border, marginLeft: 64 },
  logoutBtn: { flexDirection: "row", alignItems: "center", gap: 10, marginHorizontal: 20, marginTop: 4, marginBottom: 16, backgroundColor: `${C.danger}12`, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: `${C.danger}30` },
  logoutText: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.danger },
  version: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary, textAlign: "center", marginBottom: 8 },
});
