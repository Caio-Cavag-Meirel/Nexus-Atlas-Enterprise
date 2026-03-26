import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/auth";
import Colors from "@/constants/colors";

const C = Colors.dark;

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Preencha usuário e senha.");
      return;
    }
    setError("");
    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);
    if (result.success) {
      router.replace("/(tabs)");
    } else {
      setError(result.error ?? "Erro ao autenticar.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: topPad, paddingBottom: bottomPad }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Logo area */}
      <View style={styles.logoArea}>
        <View style={styles.logoMark}>
          <View style={styles.logoDiamond} />
        </View>
        <Text style={styles.logoName}>NEXUS</Text>
        <Text style={styles.logoSub}>ENTERPRISE ATLAS</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Acesso Restrito</Text>
        <Text style={styles.cardSub}>Plataforma corporativa · Somente admin</Text>

        {/* Email */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Usuário</Text>
          <View style={[styles.input, error && styles.inputError]}>
            <Feather name="user" size={16} color={C.textTertiary} />
            <TextInput
              style={styles.inputText}
              placeholder="usuario@empresa.com"
              placeholderTextColor={C.textTertiary}
              value={email}
              onChangeText={(t) => { setEmail(t); setError(""); }}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Senha</Text>
          <View style={[styles.input, error && styles.inputError]}>
            <Feather name="lock" size={16} color={C.textTertiary} />
            <TextInput
              style={styles.inputText}
              placeholder="••••••••"
              placeholderTextColor={C.textTertiary}
              value={password}
              onChangeText={(t) => { setPassword(t); setError(""); }}
              secureTextEntry={!showPass}
              autoCorrect={false}
            />
            <Pressable onPress={() => setShowPass(!showPass)}>
              <Feather name={showPass ? "eye-off" : "eye"} size={16} color={C.textTertiary} />
            </Pressable>
          </View>
        </View>

        {/* Error */}
        {error ? (
          <View style={styles.errorBox}>
            <Feather name="alert-circle" size={14} color={C.danger} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {/* Submit */}
        <Pressable
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed, loading && styles.btnDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={C.background} size="small" />
          ) : (
            <>
              <Text style={styles.btnText}>Entrar</Text>
              <Feather name="arrow-right" size={16} color={C.background} />
            </>
          )}
        </Pressable>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerDot} />
        <Text style={styles.footerText}>Sistema seguro · Acesso monitorado</Text>
        <View style={styles.footerDot} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 32,
  },
  logoArea: {
    alignItems: "center",
    gap: 8,
  },
  logoMark: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.borderGold,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  logoDiamond: {
    width: 28,
    height: 28,
    backgroundColor: C.tint,
    transform: [{ rotate: "45deg" }],
    borderRadius: 4,
  },
  logoName: {
    fontFamily: "Inter_700Bold",
    fontSize: 28,
    color: C.tint,
    letterSpacing: 8,
  },
  logoSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: C.textTertiary,
    letterSpacing: 4,
  },
  card: {
    backgroundColor: C.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: C.border,
    gap: 16,
  },
  cardTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    color: C.text,
    letterSpacing: -0.3,
  },
  cardSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.textTertiary,
    marginTop: -8,
  },
  fieldGroup: { gap: 6 },
  fieldLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: C.textSecondary,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  input: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: C.surfaceElevated,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: C.border,
  },
  inputError: { borderColor: C.danger },
  inputText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    color: C.text,
    padding: 0,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: `${C.danger}18`,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: `${C.danger}30`,
  },
  errorText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: C.danger,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: C.tint,
    borderRadius: 12,
    paddingVertical: 15,
    marginTop: 4,
  },
  btnPressed: { opacity: 0.85 },
  btnDisabled: { opacity: 0.6 },
  btnText: {
    fontFamily: "Inter_700Bold",
    fontSize: 15,
    color: C.background,
    letterSpacing: 0.3,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  footerDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.tintDim,
  },
  footerText: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: C.textTertiary,
    letterSpacing: 0.5,
  },
});
