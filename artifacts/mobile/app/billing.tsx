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

import Colors from "@/constants/colors";
import { useAuth } from "@/context/auth";

const C = Colors.dark;

const PLANS = [
  {
    id: "free",
    name: "Free",
    role: "Aluno",
    monthly: 0,
    annual: 0,
    color: C.textSecondary,
    features: ["1 aluno", "Treino atual", "Progresso básico", "Orientações do personal"],
    missing: ["Atlas IA", "Scanner", "Biblioteca", "Prescrições avançadas", "Lab"],
  },
  {
    id: "starter",
    name: "Starter",
    role: "Personal",
    monthly: 89,
    annual: 890,
    color: "#6C8EF5",
    popular: false,
    features: ["Até 10 alunos", "Prescrições ilimitadas", "Check-ins", "Anamneses", "Atlas IA básico"],
    missing: ["Scanner", "Biblioteca premium", "Lab completo", "Suporte prioritário"],
  },
  {
    id: "pro",
    name: "Pro",
    role: "Personal",
    monthly: 149,
    annual: 1490,
    color: C.tint,
    popular: true,
    features: ["Até 30 alunos", "Atlas IA completo", "Scanner", "Biblioteca premium", "Nexus Lab", "Analytics avançado", "Suporte prioritário"],
    missing: ["Alunos ilimitados"],
  },
  {
    id: "elite",
    name: "Elite",
    role: "Personal",
    monthly: 249,
    annual: 2490,
    color: "#EC4899",
    popular: false,
    features: ["Alunos ilimitados", "Todos os módulos", "API access", "White-label", "Gerente de conta dedicado", "Treinamento personalizado"],
    missing: [],
  },
];

function PlanCard({ plan, isAnnual, currentPlan }: { plan: typeof PLANS[0]; isAnnual: boolean; currentPlan: string }) {
  const price = isAnnual ? plan.annual : plan.monthly;
  const isCurrent = currentPlan.toLowerCase().includes(plan.name.toLowerCase()) || (currentPlan.includes("Vitalício") && plan.id === "elite");

  return (
    <View style={[styles.planCard, plan.popular && styles.planCardPopular, isCurrent && styles.planCardCurrent]}>
      {plan.popular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>Mais popular</Text>
        </View>
      )}
      {isCurrent && (
        <View style={[styles.popularBadge, { backgroundColor: `${C.success}20` }]}>
          <Text style={[styles.popularText, { color: C.success }]}>Seu plano</Text>
        </View>
      )}
      <View style={styles.planHeader}>
        <View style={[styles.planIcon, { backgroundColor: `${plan.color}18` }]}>
          <Feather name="star" size={18} color={plan.color} />
        </View>
        <View>
          <Text style={styles.planName}>{plan.name}</Text>
          <Text style={styles.planRole}>{plan.role}</Text>
        </View>
      </View>
      <View style={styles.priceRow}>
        {plan.monthly === 0 ? (
          <Text style={[styles.priceMain, { color: plan.color }]}>Grátis</Text>
        ) : (
          <>
            <Text style={styles.priceCurrency}>R$</Text>
            <Text style={[styles.priceMain, { color: plan.color }]}>{price}</Text>
            <Text style={styles.pricePeriod}>/{isAnnual ? "ano" : "mês"}</Text>
          </>
        )}
      </View>
      {isAnnual && plan.monthly > 0 && (
        <Text style={styles.savingText}>Economia de R$ {plan.monthly * 2}/ano</Text>
      )}
      <View style={styles.featureList}>
        {plan.features.map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <Feather name="check" size={13} color={plan.color} />
            <Text style={styles.featureTxt}>{f}</Text>
          </View>
        ))}
        {plan.missing.map((f, i) => (
          <View key={`m${i}`} style={styles.featureRow}>
            <Feather name="x" size={13} color={C.textTertiary} />
            <Text style={[styles.featureTxt, { color: C.textTertiary }]}>{f}</Text>
          </View>
        ))}
      </View>
      <Pressable
        style={({ pressed }) => [
          styles.selectBtn,
          { backgroundColor: isCurrent ? `${C.success}20` : plan.popular ? C.tint : C.surface },
          pressed && { opacity: 0.8 },
        ]}
        disabled={isCurrent}
      >
        <Text style={[styles.selectBtnTxt, { color: isCurrent ? C.success : plan.popular ? C.background : plan.color }]}>
          {isCurrent ? "Plano atual" : plan.monthly === 0 ? "Começar grátis" : "Assinar agora"}
        </Text>
      </Pressable>
    </View>
  );
}

export default function BillingScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const { user } = useAuth();
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 60 }}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Feather name="arrow-left" size={20} color={C.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Planos</Text>
          <Text style={styles.subtitle}>Escolha o plano ideal para você</Text>
        </View>
      </View>

      {/* Current plan banner */}
      <View style={styles.currentBanner}>
        <Feather name="star" size={16} color={C.tint} />
        <Text style={styles.currentBannerTxt}>Plano atual: <Text style={{ color: C.tint, fontFamily: "Inter_600SemiBold" }}>{user?.plan}</Text></Text>
      </View>

      {/* Toggle */}
      <View style={styles.toggleRow}>
        <Pressable style={[styles.toggleBtn, !isAnnual && styles.toggleBtnActive]} onPress={() => setIsAnnual(false)}>
          <Text style={[styles.toggleTxt, !isAnnual && styles.toggleTxtActive]}>Mensal</Text>
        </Pressable>
        <Pressable style={[styles.toggleBtn, isAnnual && styles.toggleBtnActive]} onPress={() => setIsAnnual(true)}>
          <Text style={[styles.toggleTxt, isAnnual && styles.toggleTxtActive]}>Anual</Text>
          <View style={styles.saveBadge}><Text style={styles.saveBadgeTxt}>-17%</Text></View>
        </Pressable>
      </View>

      {/* Plans */}
      <View style={styles.plansContainer}>
        {PLANS.map(plan => (
          <PlanCard key={plan.id} plan={plan} isAnnual={isAnnual} currentPlan={user?.plan ?? ""} />
        ))}
      </View>

      {/* Nexus Lifetime */}
      <View style={styles.lifetimeCard}>
        <View style={styles.lifetimeHeader}>
          <Feather name="award" size={22} color={C.tint} />
          <Text style={styles.lifetimeTitle}>Nexus Atlas Vitalício</Text>
        </View>
        <Text style={styles.lifetimeDesc}>Acesso completo para sempre. Sem assinatura, sem renovação. Todos os módulos presentes e futuros incluídos.</Text>
        <View style={styles.lifetimePriceRow}>
          <Text style={styles.lifetimePriceCurrency}>R$</Text>
          <Text style={styles.lifetimePrice}>4.997</Text>
          <Text style={styles.lifetimePriceSub}>pagamento único</Text>
        </View>
        <Pressable style={({ pressed }) => [styles.lifetimeBtn, pressed && { opacity: 0.85 }]}>
          <Feather name="award" size={16} color={C.background} />
          <Text style={styles.lifetimeBtnTxt}>Quero acesso vitalício</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 12, paddingTop: 8, gap: 12 },
  back: { padding: 4 },
  title: { fontFamily: "Inter_700Bold", fontSize: 24, color: C.text, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  currentBanner: { flexDirection: "row", alignItems: "center", gap: 8, marginHorizontal: 20, backgroundColor: `${C.tint}12`, borderRadius: 12, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: C.borderGold },
  currentBannerTxt: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.text },
  toggleRow: { flexDirection: "row", marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 12, padding: 4, marginBottom: 20, borderWidth: 1, borderColor: C.border },
  toggleBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 9, borderRadius: 9 },
  toggleBtnActive: { backgroundColor: C.tint },
  toggleTxt: { fontFamily: "Inter_500Medium", fontSize: 14, color: C.textSecondary },
  toggleTxtActive: { color: C.background, fontFamily: "Inter_600SemiBold" },
  saveBadge: { backgroundColor: C.success, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  saveBadgeTxt: { fontFamily: "Inter_700Bold", fontSize: 10, color: "#fff" },
  plansContainer: { paddingHorizontal: 20, gap: 12, marginBottom: 20 },
  planCard: { backgroundColor: C.surface, borderRadius: 18, padding: 18, borderWidth: 1, borderColor: C.border },
  planCardPopular: { borderColor: C.borderGold, borderWidth: 1.5 },
  planCardCurrent: { borderColor: `${C.success}60` },
  popularBadge: { alignSelf: "flex-start", backgroundColor: `${C.tint}20`, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginBottom: 12 },
  popularText: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: C.tint },
  planHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  planIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  planName: { fontFamily: "Inter_700Bold", fontSize: 18, color: C.text },
  planRole: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  priceRow: { flexDirection: "row", alignItems: "flex-end", gap: 2, marginBottom: 4 },
  priceCurrency: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.textSecondary, marginBottom: 4 },
  priceMain: { fontFamily: "Inter_700Bold", fontSize: 32, letterSpacing: -1 },
  pricePeriod: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, marginBottom: 6 },
  savingText: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.success, marginBottom: 14 },
  featureList: { gap: 8, marginBottom: 16, marginTop: 12 },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  featureTxt: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.text },
  selectBtn: { borderRadius: 12, paddingVertical: 13, alignItems: "center", borderWidth: 1, borderColor: C.border },
  selectBtnTxt: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  lifetimeCard: { marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 18, padding: 20, borderWidth: 1.5, borderColor: C.borderGold },
  lifetimeHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  lifetimeTitle: { fontFamily: "Inter_700Bold", fontSize: 18, color: C.tint },
  lifetimeDesc: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, lineHeight: 20, marginBottom: 16 },
  lifetimePriceRow: { flexDirection: "row", alignItems: "flex-end", gap: 4, marginBottom: 16 },
  lifetimePriceCurrency: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.textSecondary, marginBottom: 4 },
  lifetimePrice: { fontFamily: "Inter_700Bold", fontSize: 36, color: C.tint, letterSpacing: -1 },
  lifetimePriceSub: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginBottom: 6 },
  lifetimeBtn: { backgroundColor: C.tint, borderRadius: 12, paddingVertical: 13, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  lifetimeBtnTxt: { fontFamily: "Inter_600SemiBold", fontSize: 15, color: C.background },
});
