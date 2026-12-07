import type { PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function Tela({ children }: PropsWithChildren) {
  return (
    <SafeAreaView style={estilos.tela} edges={['bottom', 'left', 'right']}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={estilos.rolagem}>
        <View style={estilos.conteudo}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

type BotaoProps = {
  titulo: string;
  aoPressionar: () => void;
  secundario?: boolean;
};

export function Botao({ titulo, aoPressionar, secundario = false }: BotaoProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={aoPressionar}
      style={({ pressed }) => [
        estilos.botao,
        secundario && estilos.botaoSecundario,
        pressed && { opacity: 0.7 },
      ]}
    >
      <Text style={[estilos.textoBotao, secundario && estilos.textoSecundario]}>{titulo}</Text>
    </Pressable>
  );
}

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#ffffff' },
  rolagem: { paddingHorizontal: 20, paddingVertical: 28 },
  conteudo: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: 16 },
  titulo: { fontSize: 28, fontWeight: '700', color: '#191919' },
  rotulo: { fontSize: 16, fontWeight: '600', color: '#252525' },
  grupo: { gap: 8 },
  campo: {
    minHeight: 48, borderRadius: 8, borderWidth: 1, borderColor: '#818181',
    paddingHorizontal: 14, paddingVertical: 10, fontSize: 17, color: '#191919',
  },
  texto: { fontSize: 16, color: '#333333', lineHeight: 24 },
  botao: {
    minHeight: 48, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center', backgroundColor: '#242424',
  },
  botaoSecundario: { borderWidth: 1, borderColor: '#909090', backgroundColor: '#ffffff' },
  textoBotao: { fontSize: 16, fontWeight: '600', color: '#ffffff', textAlign: 'center' },
  textoSecundario: { color: '#242424' },
});
