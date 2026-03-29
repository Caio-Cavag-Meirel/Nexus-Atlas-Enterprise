import { Feather } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import Colors from "@/constants/colors";

const C = Colors.dark;

type Message = { id: string; role: "user" | "assistant"; text: string };

const QUICK_PROMPTS = [
  { id: "1", icon: "zap" as const, label: "Montar prescrição", prompt: "Crie uma prescrição de hipertrofia para iniciante, 3x por semana." },
  { id: "2", icon: "activity" as const, label: "Periodização", prompt: "Explique periodização linear vs ondulatória para intermediários." },
  { id: "3", icon: "book" as const, label: "Anamnese", prompt: "Quais perguntas essenciais devo incluir em uma anamnese completa?" },
  { id: "4", icon: "trending-up" as const, label: "Progressão", prompt: "Como estruturar progressão de carga para aluno estagnado há 3 semanas?" },
  { id: "5", icon: "shield" as const, label: "Lesão/Restrição", prompt: "Adaptações para aluno com dor lombar crônica no treino de força." },
  { id: "6", icon: "cpu" as const, label: "Suplementação", prompt: "Qual o protocolo de creatina baseado em evidências atuais?" },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "0",
    role: "assistant",
    text: "Olá! Sou o **Atlas**, seu assistente científico de performance. Posso ajudar com prescrições, periodização, fisiologia do exercício, análise de anamnese e muito mais.\n\nComo posso auxiliar você hoje?",
  },
];

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAssistant]}>
      {!isUser && (
        <View style={styles.atlasIcon}>
          <Feather name="cpu" size={12} color={C.tint} />
        </View>
      )}
      <View style={[styles.bubbleContent, isUser ? styles.bubbleContentUser : styles.bubbleContentAssistant]}>
        <Text style={[styles.bubbleText, isUser && styles.bubbleTextUser]}>
          {msg.text}
        </Text>
      </View>
    </View>
  );
}

export default function AtlasScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const flatRef = useRef<FlatList>(null);
  const isWeb = Platform.OS === "web";

  const ATLAS_RESPONSES: Record<string, string> = {
    default: "Ótima pergunta. Com base nas evidências atuais da ciência do exercício, posso afirmar que este é um tema com múltiplas variáveis importantes. Recomendo considerar o contexto individual do aluno, histórico de treinamento e objetivos específicos antes de tomar qualquer decisão de prescrição.",
  };

  const send = async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput("");

    const userMsg: Message = { id: Date.now().toString(), role: "user", text: msg };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1200));

    let response = "Analisando sua pergunta sobre **\"" + msg.slice(0, 40) + (msg.length > 40 ? "..." : "") + "\"**...\n\nCom base nas evidências científicas mais recentes, esta é uma questão que envolve:\n\n• Princípios de especificidade e individualidade biológica\n• Análise do histórico e capacidade atual do aluno\n• Objetivos de curto, médio e longo prazo\n\nRecomendo estruturar a abordagem de forma progressiva, respeitando os princípios de overload e recuperação adequada. Posso detalhar algum aspecto específico?";

    if (msg.toLowerCase().includes("prescrição") || msg.toLowerCase().includes("prescrição")) {
      response = "**Prescrição de Treino — Protocolo Base:**\n\n📋 **Estrutura sugerida:**\n• Frequência: 3-4x/semana\n• Volume: 10-20 séries/músculo/semana\n• Intensidade: 65-85% 1RM\n• RIR: 1-3 nas séries de trabalho\n\n⚡ **Exercícios compostos como base:**\nAgachamento, Terra, Supino, Remada, Desenvolvimento\n\n📈 **Progressão:**\nDuplique a progressão de carga a cada 2-3 semanas com base na aderência e percepção de esforço.";
    }

    const assistantMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", text: response };
    setMessages((prev) => [...prev, assistantMsg]);
    setLoading(false);
    setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={tabBarHeight}
    >
      <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.atlasBadge}>
              <Feather name="cpu" size={18} color={C.tint} />
            </View>
            <View>
              <Text style={styles.title}>Atlas</Text>
              <Text style={styles.subtitle}>Assistente Científico de Performance</Text>
            </View>
          </View>
          <View style={styles.onlineDot} />
        </View>

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.promptsRow} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
            {QUICK_PROMPTS.map((p) => (
              <Pressable
                key={p.id}
                style={({ pressed }) => [styles.promptChip, pressed && { opacity: 0.8 }]}
                onPress={() => send(p.prompt)}
              >
                <Feather name={p.icon} size={13} color={C.tint} />
                <Text style={styles.promptLabel}>{p.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {/* Messages */}
        <FlatList
          ref={flatRef}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <MessageBubble msg={item} />}
          contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: false })}
          ListFooterComponent={
            loading ? (
              <View style={styles.bubble}>
                <View style={styles.atlasIcon}>
                  <Feather name="cpu" size={12} color={C.tint} />
                </View>
                <View style={styles.typingBubble}>
                  <Text style={styles.typingText}>Atlas está pensando...</Text>
                </View>
              </View>
            ) : null
          }
        />

        {/* Input */}
        <View style={[styles.inputRow, { paddingBottom: Math.max(insets.bottom, isWeb ? 34 : 8) + (isWeb ? 0 : tabBarHeight - insets.bottom) }]}>
          <TextInput
            style={styles.input}
            placeholder="Pergunte sobre prescrição, periodização..."
            placeholderTextColor={C.textTertiary}
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
            onSubmitEditing={() => send()}
          />
          <Pressable
            style={({ pressed }) => [styles.sendBtn, pressed && { opacity: 0.8 }, (!input.trim() || loading) && styles.sendBtnDisabled]}
            onPress={() => send()}
            disabled={!input.trim() || loading}
          >
            <Feather name="send" size={16} color={input.trim() && !loading ? C.background : C.textTertiary} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 12, paddingTop: 8 },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  atlasBadge: { width: 42, height: 42, borderRadius: 14, backgroundColor: `${C.tint}15`, borderWidth: 1, borderColor: C.borderGold, alignItems: "center", justifyContent: "center" },
  title: { fontFamily: "Inter_700Bold", fontSize: 22, color: C.text, letterSpacing: -0.3 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 11, color: C.textSecondary },
  onlineDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: C.success, borderWidth: 2, borderColor: C.background },
  promptsRow: { marginBottom: 8 },
  promptChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: C.surface, borderRadius: 20, borderWidth: 1, borderColor: C.borderGold },
  promptLabel: { fontFamily: "Inter_500Medium", fontSize: 12, color: C.text },
  bubble: { flexDirection: "row", alignItems: "flex-end", marginBottom: 12 },
  bubbleUser: { justifyContent: "flex-end" },
  bubbleAssistant: { justifyContent: "flex-start" },
  atlasIcon: { width: 24, height: 24, borderRadius: 8, backgroundColor: `${C.tint}20`, alignItems: "center", justifyContent: "center", marginRight: 8, marginBottom: 2 },
  bubbleContent: { maxWidth: "80%", borderRadius: 16, padding: 12 },
  bubbleContentAssistant: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderBottomLeftRadius: 4 },
  bubbleContentUser: { backgroundColor: C.tint, borderBottomRightRadius: 4 },
  bubbleText: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.text, lineHeight: 20 },
  bubbleTextUser: { color: C.background },
  typingBubble: { backgroundColor: C.surface, borderRadius: 16, borderBottomLeftRadius: 4, padding: 12, borderWidth: 1, borderColor: C.border },
  typingText: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary },
  inputRow: { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: 16, paddingTop: 12, gap: 10, borderTopWidth: 1, borderTopColor: C.border, backgroundColor: C.background },
  input: { flex: 1, backgroundColor: C.surface, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, fontFamily: "Inter_400Regular", fontSize: 14, color: C.text, borderWidth: 1, borderColor: C.border, maxHeight: 100 },
  sendBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: C.tint, alignItems: "center", justifyContent: "center" },
  sendBtnDisabled: { backgroundColor: C.surface },
});
