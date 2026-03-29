import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const C = Colors.dark;
const { width: W } = Dimensions.get("window");

type Role = "personal_trainer" | "student" | null;

const STEPS_PERSONAL = [
  {
    id: "welcome",
    type: "welcome",
    title: "Bem-vindo ao\nNEXUS Atlas",
    subtitle: "A plataforma profissional de personal trainers. Configure seu perfil em menos de 2 minutos.",
    icon: "zap" as const,
    color: C.tint,
  },
  {
    id: "role",
    type: "role",
    title: "Qual é seu perfil?",
    subtitle: "Vamos personalizar a experiência para você.",
    icon: "user" as const,
    color: "#6C8EF5",
  },
  {
    id: "profile",
    type: "profile",
    title: "Seu perfil profissional",
    subtitle: "Informações que aparecem para seus alunos.",
    icon: "edit-2" as const,
    color: C.tint,
  },
  {
    id: "specialties",
    type: "specialties",
    title: "Especialidades",
    subtitle: "Selecione suas áreas de atuação.",
    icon: "award" as const,
    color: "#8B5CF6",
  },
  {
    id: "goals",
    type: "goals",
    title: "Primeiros alunos",
    subtitle: "Como pretende usar a plataforma inicialmente?",
    icon: "target" as const,
    color: C.success,
  },
  {
    id: "finish",
    type: "finish",
    title: "Tudo pronto!",
    subtitle: "Seu espaço profissional está configurado. Comece a cadastrar seus alunos.",
    icon: "check-circle" as const,
    color: C.success,
  },
];

const SPECIALTIES = [
  "Hipertrofia", "Emagrecimento", "Força", "Reabilitação",
  "Performance Atlética", "Idosos", "Gestantes", "Funcional",
  "Crossfit", "Musculação", "HIIT", "Pilates",
];

const USE_CASES = [
  { id: "a", icon: "users" as const, title: "Migrar alunos existentes", desc: "Já tenho alunos e quero centralizá-los" },
  { id: "b", icon: "user-plus" as const, title: "Começar do zero", desc: "Quero captar novos alunos pela plataforma" },
  { id: "c", icon: "book-open" as const, title: "Organizar meu conhecimento", desc: "Usar para prescrições e biblioteca" },
];

function WelcomeStep() {
  return (
    <View style={styles.stepCenter}>
      <View style={styles.bigIcon}>
        <Feather name="zap" size={48} color={C.tint} />
      </View>
      <Text style={styles.bigTitle}>{"Bem-vindo ao\nNEXUS Atlas"}</Text>
      <Text style={styles.bigSubtitle}>A plataforma profissional de personal trainers. Configure seu perfil em menos de 2 minutos.</Text>
      <View style={styles.featureList}>
        {["Gestão de alunos e prescrições", "Atlas IA para ciência aplicada", "Scanner e análise inteligente", "Biblioteca técnica premium"].map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <Feather name="check" size={14} color={C.tint} />
            <Text style={styles.featureTxt}>{f}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function RoleStep({ onSelect }: { onSelect: (role: Role) => void }) {
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Qual é seu perfil?</Text>
      <Text style={styles.stepSubtitle}>Vamos personalizar a experiência para você.</Text>
      <View style={styles.roleCards}>
        <Pressable
          style={({ pressed }) => [styles.roleCard, pressed && { opacity: 0.85 }]}
          onPress={() => onSelect("personal_trainer")}
        >
          <View style={[styles.roleIcon, { backgroundColor: `${C.tint}20` }]}>
            <Feather name="award" size={28} color={C.tint} />
          </View>
          <Text style={styles.roleName}>Personal Trainer</Text>
          <Text style={styles.roleDesc}>Gerencio alunos, crio prescrições e acompanho evolução</Text>
          <Feather name="chevron-right" size={16} color={C.tint} style={{ marginTop: 8 }} />
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.roleCard, pressed && { opacity: 0.85 }]}
          onPress={() => onSelect("student")}
        >
          <View style={[styles.roleIcon, { backgroundColor: "#6C8EF220" }]}>
            <Feather name="user" size={28} color="#6C8EF5" />
          </View>
          <Text style={styles.roleName}>Aluno</Text>
          <Text style={styles.roleDesc}>Acompanho meus treinos, evolução e prescrições do personal</Text>
          <Feather name="chevron-right" size={16} color="#6C8EF5" style={{ marginTop: 8 }} />
        </Pressable>
      </View>
    </View>
  );
}

function ProfileStep({ name, setName, cref, setCref }: { name: string; setName: (v: string) => void; cref: string; setCref: (v: string) => void }) {
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Perfil profissional</Text>
      <Text style={styles.stepSubtitle}>Informações que aparecem para seus alunos.</Text>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Nome completo *</Text>
        <TextInput style={styles.inputField} value={name} onChangeText={setName} placeholder="João Silva" placeholderTextColor={C.textTertiary} />
      </View>
      <View style={styles.formGroup}>
        <Text style={styles.label}>CREF (opcional)</Text>
        <TextInput style={styles.inputField} value={cref} onChangeText={setCref} placeholder="Ex: 012345-G/SP" placeholderTextColor={C.textTertiary} />
      </View>
      <View style={styles.avatarPicker}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitial}>{name ? name.charAt(0).toUpperCase() : "?"}</Text>
        </View>
        <Pressable style={styles.avatarBtn}>
          <Feather name="camera" size={14} color={C.tint} />
          <Text style={styles.avatarBtnTxt}>Adicionar foto</Text>
        </Pressable>
      </View>
    </View>
  );
}

function SpecialtiesStep({ selected, toggle }: { selected: string[]; toggle: (s: string) => void }) {
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Especialidades</Text>
      <Text style={styles.stepSubtitle}>Selecione suas áreas de atuação (múltiplas).</Text>
      <View style={styles.specialtyGrid}>
        {SPECIALTIES.map(s => {
          const active = selected.includes(s);
          return (
            <Pressable
              key={s}
              style={[styles.specialtyChip, active && styles.specialtyChipActive]}
              onPress={() => toggle(s)}
            >
              {active && <Feather name="check" size={12} color={C.background} />}
              <Text style={[styles.specialtyTxt, active && styles.specialtyTxtActive]}>{s}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function GoalsStep({ selected, setSelected }: { selected: string; setSelected: (v: string) => void }) {
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Como vai usar?</Text>
      <Text style={styles.stepSubtitle}>Nos ajuda a mostrar o que é mais relevante para você.</Text>
      <View style={styles.useCases}>
        {USE_CASES.map(uc => (
          <Pressable
            key={uc.id}
            style={[styles.useCaseCard, selected === uc.id && styles.useCaseCardActive]}
            onPress={() => setSelected(uc.id)}
          >
            <View style={[styles.useCaseIcon, { backgroundColor: selected === uc.id ? `${C.tint}20` : C.surfaceElevated }]}>
              <Feather name={uc.icon} size={20} color={selected === uc.id ? C.tint : C.textSecondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.useCaseTitle, selected === uc.id && { color: C.tint }]}>{uc.title}</Text>
              <Text style={styles.useCaseDesc}>{uc.desc}</Text>
            </View>
            {selected === uc.id && <Feather name="check-circle" size={18} color={C.tint} />}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function FinishStep({ name }: { name: string }) {
  return (
    <View style={styles.stepCenter}>
      <View style={[styles.bigIcon, { backgroundColor: `${C.success}20` }]}>
        <Feather name="check-circle" size={48} color={C.success} />
      </View>
      <Text style={styles.bigTitle}>{"Tudo pronto!"}</Text>
      <Text style={styles.bigSubtitle}>{name ? `${name}, seu` : "Seu"} espaço profissional está configurado. Explore a plataforma e adicione seus primeiros alunos.</Text>
      <View style={styles.nextSteps}>
        <Text style={styles.nextStepsTitle}>Próximos passos sugeridos:</Text>
        {["Cadastrar seu primeiro aluno", "Criar uma prescrição de treino", "Explorar o Atlas IA"].map((s, i) => (
          <View key={i} style={styles.nextStepRow}>
            <View style={styles.stepNum}><Text style={styles.stepNumTxt}>{i + 1}</Text></View>
            <Text style={styles.nextStepTxt}>{s}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<Role>(null);
  const [name, setName] = useState("");
  const [cref, setCref] = useState("");
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [useCase, setUseCase] = useState("");
  const progress = useRef(new Animated.Value(0)).current;

  const TOTAL = STEPS_PERSONAL.length;

  const animateProgress = (to: number) => {
    Animated.timing(progress, { toValue: to / (TOTAL - 1), duration: 300, useNativeDriver: false }).start();
  };

  const next = () => {
    if (step < TOTAL - 1) {
      const next = step + 1;
      setStep(next);
      animateProgress(next);
    } else {
      router.replace("/(tabs)");
    }
  };

  const back = () => {
    if (step > 0) {
      const prev = step - 1;
      setStep(prev);
      animateProgress(prev);
    }
  };

  const toggleSpecialty = (s: string) => {
    setSpecialties(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const handleRoleSelect = (r: Role) => {
    setRole(r);
    next();
  };

  const canContinue = () => {
    const s = STEPS_PERSONAL[step];
    if (s.type === "role") return false; // role selection auto-advances
    if (s.type === "profile") return name.trim().length >= 2;
    return true;
  };

  const barWidth = progress.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });
  const currentStep = STEPS_PERSONAL[step];

  return (
    <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, { width: barWidth as any }]} />
      </View>

      {/* Navigation */}
      <View style={styles.nav}>
        {step > 0 ? (
          <Pressable onPress={back} style={styles.navBtn}>
            <Feather name="arrow-left" size={20} color={C.text} />
          </Pressable>
        ) : <View style={{ width: 40 }} />}
        <Text style={styles.stepCounter}>{step + 1} / {TOTAL}</Text>
        {step < TOTAL - 1 && currentStep.type !== "role" ? (
          <Pressable onPress={next}>
            <Text style={[styles.skipTxt, { opacity: canContinue() ? 0 : 0.5 }]}>Pular</Text>
          </Pressable>
        ) : <View style={{ width: 40 }} />}
      </View>

      {/* Content */}
      <View style={{ flex: 1 }}>
        {step === 0 && <WelcomeStep />}
        {step === 1 && <RoleStep onSelect={handleRoleSelect} />}
        {step === 2 && <ProfileStep name={name} setName={setName} cref={cref} setCref={setCref} />}
        {step === 3 && <SpecialtiesStep selected={specialties} toggle={toggleSpecialty} />}
        {step === 4 && <GoalsStep selected={useCase} setSelected={setUseCase} />}
        {step === 5 && <FinishStep name={name} />}
      </View>

      {/* CTA */}
      {currentStep.type !== "role" && (
        <View style={[styles.cta, { paddingBottom: Math.max(insets.bottom, 24) }]}>
          <Pressable
            style={({ pressed }) => [styles.ctaBtn, (!canContinue() && currentStep.type !== "finish" && currentStep.type !== "welcome" && currentStep.type !== "specialties" && currentStep.type !== "goals") && styles.ctaBtnDisabled, pressed && { opacity: 0.85 }]}
            onPress={next}
          >
            <Text style={styles.ctaBtnTxt}>{step === TOTAL - 1 ? "Ir para o app" : "Continuar"}</Text>
            <Feather name={step === TOTAL - 1 ? "arrow-right" : "chevron-right"} size={18} color={C.background} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  progressTrack: { height: 3, backgroundColor: C.surfaceElevated, marginHorizontal: 0 },
  progressFill: { height: 3, backgroundColor: C.tint },
  nav: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 14 },
  navBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  stepCounter: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.textTertiary },
  skipTxt: { fontFamily: "Inter_500Medium", fontSize: 14, color: C.textSecondary },
  stepContent: { flex: 1, paddingHorizontal: 24, paddingTop: 8 },
  stepCenter: { flex: 1, paddingHorizontal: 24, alignItems: "center", paddingTop: 16 },
  bigIcon: { width: 96, height: 96, borderRadius: 28, backgroundColor: `${C.tint}18`, alignItems: "center", justifyContent: "center", marginBottom: 24, borderWidth: 1, borderColor: C.borderGold },
  bigTitle: { fontFamily: "Inter_700Bold", fontSize: 30, color: C.text, textAlign: "center", letterSpacing: -0.8, marginBottom: 12 },
  bigSubtitle: { fontFamily: "Inter_400Regular", fontSize: 15, color: C.textSecondary, textAlign: "center", lineHeight: 22, marginBottom: 28 },
  featureList: { alignSelf: "stretch", gap: 12 },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.surface, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: C.border },
  featureTxt: { fontFamily: "Inter_500Medium", fontSize: 14, color: C.text },
  stepTitle: { fontFamily: "Inter_700Bold", fontSize: 26, color: C.text, letterSpacing: -0.5, marginBottom: 8 },
  stepSubtitle: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textSecondary, lineHeight: 20, marginBottom: 24 },
  roleCards: { gap: 14 },
  roleCard: { backgroundColor: C.surface, borderRadius: 18, padding: 20, borderWidth: 1, borderColor: C.border, alignItems: "center" },
  roleIcon: { width: 60, height: 60, borderRadius: 18, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  roleName: { fontFamily: "Inter_700Bold", fontSize: 18, color: C.text, marginBottom: 6 },
  roleDesc: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, textAlign: "center", lineHeight: 18 },
  formGroup: { marginBottom: 16 },
  label: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.textSecondary, marginBottom: 8 },
  inputField: { backgroundColor: C.surface, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, fontFamily: "Inter_400Regular", fontSize: 15, color: C.text, borderWidth: 1, borderColor: C.border },
  avatarPicker: { flexDirection: "row", alignItems: "center", gap: 16, marginTop: 8 },
  avatarCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: C.tint, alignItems: "center", justifyContent: "center" },
  avatarInitial: { fontFamily: "Inter_700Bold", fontSize: 24, color: C.background },
  avatarBtn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: C.surface, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: C.borderGold },
  avatarBtnTxt: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.tint },
  specialtyGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  specialtyChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border },
  specialtyChipActive: { backgroundColor: C.tint, borderColor: C.tint },
  specialtyTxt: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.textSecondary },
  specialtyTxtActive: { color: C.background, fontFamily: "Inter_600SemiBold" },
  useCases: { gap: 12 },
  useCaseCard: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: C.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border },
  useCaseCardActive: { borderColor: C.borderGold, backgroundColor: `${C.tint}08` },
  useCaseIcon: { width: 44, height: 44, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  useCaseTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text, marginBottom: 2 },
  useCaseDesc: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary },
  nextSteps: { alignSelf: "stretch", backgroundColor: C.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border, gap: 12 },
  nextStepsTitle: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.textSecondary, marginBottom: 4 },
  nextStepRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepNum: { width: 24, height: 24, borderRadius: 12, backgroundColor: `${C.tint}25`, alignItems: "center", justifyContent: "center" },
  stepNumTxt: { fontFamily: "Inter_700Bold", fontSize: 12, color: C.tint },
  nextStepTxt: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.text },
  cta: { paddingHorizontal: 24, paddingTop: 12 },
  ctaBtn: { backgroundColor: C.tint, borderRadius: 14, paddingVertical: 15, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  ctaBtnDisabled: { backgroundColor: C.surfaceElevated },
  ctaBtnTxt: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: C.background },
});
