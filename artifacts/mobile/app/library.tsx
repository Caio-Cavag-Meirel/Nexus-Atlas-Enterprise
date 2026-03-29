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

import Colors from "@/constants/colors";

const C = Colors.dark;

const CATEGORIES = ["Todos", "Hipertrofia", "Força", "Reabilitação", "Nutrição", "Ciência", "Periodização"];

const CONTENT = [
  { id: "l1", title: "Hipertrofia: Mecanismos Moleculares da Síntese Proteica", category: "Hipertrofia", type: "Artigo", readTime: "8 min", level: "Avançado", icon: "book-open" as const, color: "#8B5CF6", excerpt: "Revisão dos mecanismos de sinalização mTOR, síntese proteica muscular e adaptações crônicas ao treinamento de força." },
  { id: "l2", title: "Periodização Ondulante vs Linear: Meta-análise 2024", category: "Periodização", type: "Pesquisa", readTime: "12 min", level: "Intermediário", icon: "bar-chart-2" as const, color: "#6C8EF5", excerpt: "Comparação sistemática entre modelos de periodização com análise de 34 estudos controlados." },
  { id: "l3", title: "Fundamentos de Prescrição para Reabilitação Lombar", category: "Reabilitação", type: "Guia", readTime: "15 min", level: "Intermediário", icon: "shield" as const, color: C.success, excerpt: "Protocolo baseado em evidências para retorno ao treinamento com disfunção lombar não-específica." },
  { id: "l4", title: "Creatina: Protocolo, Evidências e Aplicações Clínicas", category: "Nutrição", type: "Artigo", readTime: "6 min", level: "Básico", icon: "zap" as const, color: C.tint, excerpt: "Síntese das evidências sobre suplementação de creatina monohidratada e estratégias de uso prático." },
  { id: "l5", title: "Treinamento de Força para Idosos: Adaptações e Protocolos", category: "Força", type: "Guia", readTime: "10 min", level: "Intermediário", icon: "trending-up" as const, color: "#EC4899", excerpt: "Adaptações fisiológicas do treinamento de resistência em populações acima de 60 anos." },
  { id: "l6", title: "RPE e RIR: Aplicação Prática no Contexto do Personal Trainer", category: "Ciência", type: "Tutorial", readTime: "7 min", level: "Básico", icon: "activity" as const, color: "#06B6D4", excerpt: "Como usar escalas de esforço percebido para calibrar intensidade e otimizar progressão." },
  { id: "l7", title: "Volume Semanal: Como Calcular e Distribuir por Grupo Muscular", category: "Hipertrofia", type: "Artigo", readTime: "9 min", level: "Intermediário", icon: "layers" as const, color: "#F59E0B", excerpt: "Estratégias de distribuição de volume com base em capacidade de recuperação e adaptação individual." },
  { id: "l8", title: "Avaliação Funcional: FMS e Testes de Mobilidade", category: "Reabilitação", type: "Protocolo", readTime: "11 min", level: "Avançado", icon: "user-check" as const, color: C.success, excerpt: "Aplicação do Functional Movement Screen e testes complementares na triagem de alunos." },
];

const LEVEL_COLORS = { Básico: C.success, Intermediário: C.warning, Avançado: "#8B5CF6" };
const TYPE_COLORS: Record<string, string> = { Artigo: "#6C8EF5", Pesquisa: "#EC4899", Guia: C.tint, Tutorial: C.success, Protocolo: "#F59E0B" };

function ContentCard({ item }: { item: typeof CONTENT[0] }) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.cardIcon, { backgroundColor: `${item.color}18` }]}>
          <Feather name={item.icon} size={18} color={item.color} />
        </View>
        <View style={styles.cardMeta}>
          <View style={[styles.typeBadge, { backgroundColor: `${TYPE_COLORS[item.type]}20` }]}>
            <Text style={[styles.typeText, { color: TYPE_COLORS[item.type] }]}>{item.type}</Text>
          </View>
          <View style={[styles.levelBadge, { backgroundColor: `${LEVEL_COLORS[item.level as keyof typeof LEVEL_COLORS]}20` }]}>
            <Text style={[styles.levelText, { color: LEVEL_COLORS[item.level as keyof typeof LEVEL_COLORS] }]}>{item.level}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardExcerpt} numberOfLines={2}>{item.excerpt}</Text>
      <View style={styles.cardFooter}>
        <Feather name="clock" size={11} color={C.textTertiary} />
        <Text style={styles.readTime}>{item.readTime}</Text>
        <Text style={styles.readMore}>Ler mais →</Text>
      </View>
    </Pressable>
  );
}

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = CONTENT.filter(c => {
    const matchCat = category === "Todos" || c.category === category;
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Feather name="arrow-left" size={20} color={C.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Biblioteca</Text>
          <Text style={styles.subtitle}>Conteúdo técnico e científico premium</Text>
        </View>
      </View>

      <View style={styles.searchRow}>
        <Feather name="search" size={15} color={C.textTertiary} style={{ marginRight: 8 }} />
        <TextInput style={styles.searchInput} placeholder="Buscar conteúdo..." placeholderTextColor={C.textTertiary} value={search} onChangeText={setSearch} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {CATEGORIES.map(cat => (
          <Pressable key={cat} style={[styles.chip, category === cat && styles.chipActive]} onPress={() => setCategory(cat)}>
            <Text style={[styles.chipTxt, category === cat && styles.chipTxtActive]}>{cat}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={({ item }) => <ContentCard item={item} />}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60, paddingTop: 8 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="book" size={36} color={C.textTertiary} />
            <Text style={styles.emptyText}>Nenhum conteúdo encontrado</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 12, paddingTop: 8, gap: 12 },
  back: { padding: 4 },
  title: { fontFamily: "Inter_700Bold", fontSize: 24, color: C.text, letterSpacing: -0.5 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, marginTop: 1 },
  searchRow: { flexDirection: "row", alignItems: "center", marginHorizontal: 20, backgroundColor: C.surface, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: C.border, marginBottom: 12 },
  searchInput: { flex: 1, fontFamily: "Inter_400Regular", fontSize: 14, color: C.text },
  catRow: { marginBottom: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border },
  chipActive: { backgroundColor: C.tint, borderColor: C.tint },
  chipTxt: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.textSecondary },
  chipTxtActive: { color: C.background },
  card: { backgroundColor: C.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  cardIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  cardMeta: { flexDirection: "row", gap: 6 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  typeText: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  levelBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  levelText: { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  cardTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: C.text, marginBottom: 6, lineHeight: 20 },
  cardExcerpt: { fontFamily: "Inter_400Regular", fontSize: 12, color: C.textSecondary, lineHeight: 18, marginBottom: 10 },
  cardFooter: { flexDirection: "row", alignItems: "center", gap: 4 },
  readTime: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textTertiary, flex: 1, marginLeft: 2 },
  readMore: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.tint },
  empty: { alignItems: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textTertiary },
});
