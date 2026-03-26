import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import Colors from "@/constants/colors";
import { useAuth } from "@/context/auth";

const C = Colors.dark;

type SettingRowProps = {
  icon: React.ComponentProps<typeof Feather>["name"];
  iconColor?: string;
  label: string;
  sublabel?: string;
  value?: string;
  toggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (v: boolean) => void;
  onPress?: () => void;
  last?: boolean;
};

function SettingRow({
  icon,
  iconColor = C.tint,
  label,
  sublabel,
  value,
  toggle,
  toggleValue,
  onToggle,
  onPress,
  last,
}: SettingRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, !last && styles.rowDivider, pressed && onPress && styles.rowPressed]}
    >
      <View style={[styles.rowIcon, { backgroundColor: `${iconColor}20` }]}>
        <Feather name={icon} size={15} color={iconColor} />
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowLabel}>{label}</Text>
        {sublabel ? <Text style={styles.rowSublabel}>{sublabel}</Text> : null}
      </View>
      {toggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: C.border, true: C.tint }}
          thumbColor="#fff"
        />
      ) : value ? (
        <Text style={styles.rowValue}>{value}</Text>
      ) : onPress ? (
        <Feather name="chevron-right" size={16} color={C.textTertiary} />
      ) : null}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { user, logout } = useAuth();
  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : tabBarHeight;

  const [notifications, setNotifications] = useState(true);
  const [biometrics, setBiometrics] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 16 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Settings</Text>

      {/* Profile */}
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>A</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{user?.email ?? "Admin"}</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 }}>
            <Feather name="star" size={11} color={C.tint} />
            <Text style={styles.profileRole}>{user?.plan ?? "Lifetime Elite"}</Text>
          </View>
        </View>
        <View style={styles.lifetimeBadge}>
          <Text style={styles.lifetimeText}>Vitalício</Text>
        </View>
      </View>

      {/* Account */}
      <Text style={styles.sectionLabel}>Account</Text>
      <View style={styles.section}>
        <SettingRow icon="user" label="Profile" sublabel="Manage your details" onPress={() => {}} />
        <SettingRow icon="shield" iconColor={C.success} label="Security" sublabel="Password & 2FA" onPress={() => {}} />
        <SettingRow icon="bell" iconColor={C.warning} label="Notifications" toggle toggleValue={notifications} onToggle={setNotifications} />
        <SettingRow icon="fingerprint" iconColor={C.accent} label="Biometric Login" toggle toggleValue={biometrics} onToggle={setBiometrics} last />
      </View>

      {/* Appearance */}
      <Text style={styles.sectionLabel}>Appearance</Text>
      <View style={styles.section}>
        <SettingRow icon="moon" label="Dark Mode" toggle toggleValue={darkMode} onToggle={setDarkMode} />
        <SettingRow icon="globe" label="Language" value="English" onPress={() => {}} last />
      </View>

      {/* Privacy */}
      <Text style={styles.sectionLabel}>Privacy & Data</Text>
      <View style={styles.section}>
        <SettingRow icon="bar-chart-2" iconColor={C.accentLight} label="Usage Analytics" sublabel="Help us improve the product" toggle toggleValue={analytics} onToggle={setAnalytics} />
        <SettingRow icon="download" label="Export Data" onPress={() => {}} />
        <SettingRow icon="trash-2" iconColor={C.danger} label="Delete Account" onPress={() => {}} last />
      </View>

      {/* About */}
      <Text style={styles.sectionLabel}>About</Text>
      <View style={styles.section}>
        <SettingRow icon="info" label="Version" value="1.0.0" />
        <SettingRow icon="file-text" label="Privacy Policy" onPress={() => {}} />
        <SettingRow icon="book-open" label="Terms of Service" onPress={() => {}} last />
      </View>

      {/* Sign out */}
      <Pressable onPress={handleLogout} style={({ pressed }) => [styles.signOutBtn, pressed && { opacity: 0.75 }]}>
        <Feather name="log-out" size={16} color={C.danger} />
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 28,
    color: C.text,
    letterSpacing: -0.5,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginHorizontal: 20,
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 28,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: C.tint,
    alignItems: "center",
    justifyContent: "center",
  },
  profileAvatarText: { fontFamily: "Inter_700Bold", fontSize: 16, color: C.background },
  profileInfo: { flex: 1 },
  profileName: { fontFamily: "Inter_600SemiBold", fontSize: 15, color: C.text },
  profileRole: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  lifetimeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: `${C.tint}20`,
    borderWidth: 1,
    borderColor: C.borderGold,
  },
  lifetimeText: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.tint },
  sectionLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: C.textTertiary,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginHorizontal: 20,
    marginBottom: 8,
  },
  section: {
    marginHorizontal: 20,
    backgroundColor: C.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
    marginBottom: 24,
  },
  row: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: C.border },
  rowPressed: { backgroundColor: C.surfaceElevated },
  rowIcon: { width: 32, height: 32, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  rowContent: { flex: 1 },
  rowLabel: { fontFamily: "Inter_500Medium", fontSize: 14, color: C.text },
  rowSublabel: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  rowValue: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textSecondary },
  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 20,
    backgroundColor: `${C.danger}15`,
    borderRadius: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: `${C.danger}30`,
  },
  signOutText: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.danger },
});
