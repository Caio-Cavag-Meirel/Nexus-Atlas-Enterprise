import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const C = Colors.dark;

type Tab = "1RM" | "Volume" | "RPE" | "IMC";

function Calc1RM() {
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [result, setResult] = useState<null | { epley: number; brzycki: number; lombardi: number }>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const r = parseFloat(reps);
    if (!w || !r || r < 1) return;
    setResult({
      epley: Math.round(w * (1 + r / 30)),
      brzycki: Math.round(w / (1.0278 - 0.0278 * r)),
      lombardi: Math.round(w * Math.pow(r, 0.1)),
    });
  };

  return (
    <View style={styles.calcCard}>
      <Text style={styles.calcTitle}>Calculadora de 1RM</Text>
      <Text style={styles.calcDesc}>Estimativa da carga máxima em 1 repetição</Text>
      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Carga (kg)</Text>
          <TextInput style={styles.input} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="Ex: 80" placeholderTextColor={C.textTertiary} />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Reps realizadas</Text>
          <TextInput style={styles.input} value={reps} onChangeText={setReps} keyboardType="numeric" placeholder="Ex: 8" placeholderTextColor={C.textTertiary} />
        </View>
      </View>
      <Pressable style={({ pressed }) => [styles.calcBtn, pressed && { opacity: 0.8 }]} onPress={calculate}>
        <Text style={styles.calcBtnTxt}>Calcular</Text>
      </Pressable>
      {result && (
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Estimativas de 1RM</Text>
          {[
            { formula: "Epley", value: result.epley },
            { formula: "Brzycki", value: result.brzycki },
            { formula: "Lombardi", value: result.lombardi },
          ].map(r => (
            <View key={r.formula} style={styles.resultRow}>
              <Text style={styles.resultFormula}>{r.formula}</Text>
              <Text style={styles.resultValue}>{r.value} kg</Text>
            </View>
          ))}
          <Text style={styles.resultNote}>Média: {Math.round((result.epley + result.brzycki + result.lombardi) / 3)} kg</Text>
        </View>
      )}
    </View>
  );
}

function CalcVolume() {
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<null | { total: number; perSet: number; density: string }>(null);

  const calculate = () => {
    const s = parseFloat(sets), r = parseFloat(reps), w = parseFloat(weight);
    if (!s || !r || !w) return;
    setResult({ total: Math.round(s * r * w), perSet: Math.round(r * w), density: (s * r * w / (s * 2.5)).toFixed(1) });
  };

  return (
    <View style={styles.calcCard}>
      <Text style={styles.calcTitle}>Volume de Treino</Text>
      <Text style={styles.calcDesc}>Cálculo de volume total e densidade de treino</Text>
      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Séries</Text>
          <TextInput style={styles.input} value={sets} onChangeText={setSets} keyboardType="numeric" placeholder="Ex: 4" placeholderTextColor={C.textTertiary} />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Reps</Text>
          <TextInput style={styles.input} value={reps} onChangeText={setReps} keyboardType="numeric" placeholder="Ex: 10" placeholderTextColor={C.textTertiary} />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Carga (kg)</Text>
          <TextInput style={styles.input} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="Ex: 60" placeholderTextColor={C.textTertiary} />
        </View>
      </View>
      <Pressable style={({ pressed }) => [styles.calcBtn, pressed && { opacity: 0.8 }]} onPress={calculate}>
        <Text style={styles.calcBtnTxt}>Calcular</Text>
      </Pressable>
      {result && (
        <View style={styles.resultBlock}>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>Volume Total</Text><Text style={styles.resultValue}>{result.total} kg</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>Volume/Série</Text><Text style={styles.resultValue}>{result.perSet} kg</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>Densidade</Text><Text style={styles.resultValue}>{result.density} kg/min</Text></View>
        </View>
      )}
    </View>
  );
}

function CalcRPE() {
  const [rpe, setRpe] = useState("");
  const [rm, setRm] = useState("");
  const [reps, setReps] = useState("");
  const [result, setResult] = useState<null | { load: number; rir: number; pct: number }>(null);

  const RPE_TABLE: Record<string, Record<string, number>> = {
    "10": { "1": 100, "2": 95, "3": 93, "4": 89, "5": 86, "6": 83, "8": 77, "10": 72 },
    "9.5": { "1": 98, "2": 93, "3": 90, "4": 87, "5": 84, "6": 81, "8": 76, "10": 71 },
    "9": { "1": 96, "2": 92, "3": 89, "4": 86, "5": 83, "6": 79, "8": 74, "10": 69 },
    "8": { "1": 92, "2": 87, "3": 84, "4": 81, "5": 78, "6": 75, "8": 70, "10": 65 },
    "7": { "1": 89, "2": 83, "3": 80, "4": 77, "5": 74, "6": 71, "8": 66, "10": 61 },
  };

  const calculate = () => {
    const r = parseFloat(rpe), m = parseFloat(rm), rp = parseFloat(reps);
    if (!r || !m || !rp) return;
    const pct = RPE_TABLE[String(r)]?.[String(rp)] ?? Math.round(100 - (10 - r) * 5 - rp * 2);
    setResult({ load: Math.round(m * pct / 100), rir: Math.round(10 - r), pct });
  };

  return (
    <View style={styles.calcCard}>
      <Text style={styles.calcTitle}>Calculadora RPE → Carga</Text>
      <Text style={styles.calcDesc}>Converte RPE e reps em carga de trabalho real</Text>
      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>RPE alvo</Text>
          <TextInput style={styles.input} value={rpe} onChangeText={setRpe} keyboardType="numeric" placeholder="Ex: 8" placeholderTextColor={C.textTertiary} />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>1RM (kg)</Text>
          <TextInput style={styles.input} value={rm} onChangeText={setRm} keyboardType="numeric" placeholder="Ex: 100" placeholderTextColor={C.textTertiary} />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Reps</Text>
          <TextInput style={styles.input} value={reps} onChangeText={setReps} keyboardType="numeric" placeholder="Ex: 5" placeholderTextColor={C.textTertiary} />
        </View>
      </View>
      <Pressable style={({ pressed }) => [styles.calcBtn, pressed && { opacity: 0.8 }]} onPress={calculate}>
        <Text style={styles.calcBtnTxt}>Calcular</Text>
      </Pressable>
      {result && (
        <View style={styles.resultBlock}>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>Carga recomendada</Text><Text style={[styles.resultValue, { color: C.tint }]}>{result.load} kg</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>% do 1RM</Text><Text style={styles.resultValue}>{result.pct}%</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>RIR estimado</Text><Text style={styles.resultValue}>{result.rir} reps</Text></View>
        </View>
      )}
    </View>
  );
}

function CalcIMC() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<null | { imc: number; class: string; color: string }>(null);

  const calculate = () => {
    const w = parseFloat(weight), h = parseFloat(height) / 100;
    if (!w || !h) return;
    const imc = w / (h * h);
    let cls = "Normal", color = C.success;
    if (imc < 18.5) { cls = "Abaixo do peso"; color = "#6C8EF5"; }
    else if (imc >= 25 && imc < 30) { cls = "Sobrepeso"; color = C.warning; }
    else if (imc >= 30 && imc < 35) { cls = "Obesidade Grau I"; color = C.danger; }
    else if (imc >= 35) { cls = "Obesidade Grau II+"; color = C.danger; }
    setResult({ imc: Math.round(imc * 10) / 10, class: cls, color });
  };

  return (
    <View style={styles.calcCard}>
      <Text style={styles.calcTitle}>Índice de Massa Corporal</Text>
      <Text style={styles.calcDesc}>IMC e classificação de referência clínica</Text>
      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Peso (kg)</Text>
          <TextInput style={styles.input} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="Ex: 75" placeholderTextColor={C.textTertiary} />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Altura (cm)</Text>
          <TextInput style={styles.input} value={height} onChangeText={setHeight} keyboardType="numeric" placeholder="Ex: 175" placeholderTextColor={C.textTertiary} />
        </View>
      </View>
      <Pressable style={({ pressed }) => [styles.calcBtn, pressed && { opacity: 0.8 }]} onPress={calculate}>
        <Text style={styles.calcBtnTxt}>Calcular</Text>
      </Pressable>
      {result && (
        <View style={styles.resultBlock}>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>IMC</Text><Text style={[styles.resultValue, { color: result.color, fontSize: 20 }]}>{result.imc}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultFormula}>Classificação</Text><Text style={[styles.resultValue, { color: result.color }]}>{result.class}</Text></View>
        </View>
      )}
    </View>
  );
}

export default function LabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [tab, setTab] = useState<Tab>("1RM");

  const tabs: { key: Tab; label: string; icon: "zap" | "layers" | "activity" | "user" }[] = [
    { key: "1RM", label: "1RM", icon: "zap" },
    { key: "Volume", label: "Volume", icon: "layers" },
    { key: "RPE", label: "RPE", icon: "activity" },
    { key: "IMC", label: "IMC", icon: "user" },
  ];

  return (
    <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Feather name="arrow-left" size={20} color={C.text} />
        </Pressable>
        <View>
          <Text style={styles.title}>Nexus Lab</Text>
          <Text style={styles.subtitle}>Calculadoras científicas de performance</Text>
        </View>
      </View>

      <View style={styles.tabRow}>
        {tabs.map(t => (
          <Pressable key={t.key} style={[styles.tabBtn, tab === t.key && styles.tabBtnActive]} onPress={() => setTab(t.key)}>
            <Feather name={t.icon} size={14} color={tab === t.key ? C.background : C.textSecondary} />
            <Text style={[styles.tabTxt, tab === t.key && styles.tabTxtActive]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
        {tab === "1RM" && <Calc1RM />}
        {tab === "Volume" && <CalcVolume />}
        {tab === "RPE" && <CalcRPE />}
        {tab === "IMC" && <CalcIMC />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 12, paddingTop: 8, gap: 12 },
  back: { padding: 4 },
  title: { fontFamily: "Inter_700Bold", fontSize: 24, color: C.text, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  tabRow: { flexDirection: "row", marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 14, padding: 4, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  tabBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 9, borderRadius: 10 },
  tabBtnActive: { backgroundColor: C.tint },
  tabTxt: { fontFamily: "Inter_500Medium", fontSize: 13, color: C.textSecondary },
  tabTxtActive: { color: C.background, fontFamily: "Inter_600SemiBold" },
  calcCard: { backgroundColor: C.surface, borderRadius: 18, padding: 20, borderWidth: 1, borderColor: C.border },
  calcTitle: { fontFamily: "Inter_700Bold", fontSize: 18, color: C.text, marginBottom: 4 },
  calcDesc: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, marginBottom: 20 },
  inputRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  inputGroup: { flex: 1 },
  inputLabel: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.textSecondary, marginBottom: 6 },
  input: { backgroundColor: C.surfaceElevated, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontFamily: "Inter_400Regular", fontSize: 14, color: C.text, borderWidth: 1, borderColor: C.border },
  calcBtn: { backgroundColor: C.tint, borderRadius: 12, paddingVertical: 13, alignItems: "center" },
  calcBtnTxt: { fontFamily: "Inter_600SemiBold", fontSize: 15, color: C.background },
  resultBlock: { marginTop: 16, backgroundColor: C.surfaceElevated, borderRadius: 12, padding: 14, gap: 10 },
  resultTitle: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.text, marginBottom: 4 },
  resultRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  resultFormula: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary },
  resultValue: { fontFamily: "Inter_700Bold", fontSize: 16, color: C.text },
  resultNote: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: C.tint, marginTop: 4, textAlign: "center" },
});
