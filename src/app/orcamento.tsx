import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Botao, estilos, Tela } from '../components/Tela';
import { formatarPreco, lerQuantidade, produtos, totalEmCentavos, type Produto } from '../produtos';

export default function Orcamento() {
  const router = useRouter();
  const [produto, setProduto] = useState<Produto>(produtos[0]);
  const [quantidade, setQuantidade] = useState('1');
  const [erro, setErro] = useState('');

  function verResumo() {
    const unidades = lerQuantidade(quantidade);
    if (!Number.isFinite(unidades)) {
      setErro('Informe uma quantidade inteira maior que zero.');
      return;
    }
    if (!Number.isSafeInteger(totalEmCentavos(produto, unidades))) {
      setErro('A quantidade é muito alta para calcular este orçamento.');
      return;
    }
    router.navigate({
      pathname: '/resumo',
      params: { produto: JSON.stringify(produto), quantidade: String(unidades) },
    });
  }

  return (
    <Tela>
      <Text accessibilityRole="header" style={estilos.titulo}>Monte seu orçamento</Text>
      <View style={estilos.grupo} accessibilityRole="radiogroup" accessibilityLabel="Produto">
        <Text style={estilos.rotulo}>Produto</Text>
        {produtos.map((item) => {
          const selecionado = produto.nome === item.nome;
          return (
            <Pressable
              key={item.nome}
              accessibilityRole="radio"
              aria-checked={selecionado}
              accessibilityLabel={`${item.nome}, ${formatarPreco(item.preco)}`}
              onPress={() => { setProduto(item); setErro(''); }}
              style={[opcao.linha, selecionado && opcao.selecionada]}
            >
              <View style={opcao.circulo}>{selecionado && <View style={opcao.ponto} />}</View>
              <Text style={[estilos.texto, opcao.nome]}>{item.nome}</Text>
              <Text style={estilos.texto}>{formatarPreco(item.preco)}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={estilos.grupo}>
        <Text style={estilos.rotulo}>Quantidade</Text>
        <TextInput
          accessibilityLabel="Quantidade"
          keyboardType="number-pad"
          returnKeyType="done"
          style={estilos.campo}
          value={quantidade}
          onChangeText={(texto) => { setQuantidade(texto); setErro(''); }}
          onSubmitEditing={verResumo}
        />
        {!!erro && <Text accessibilityRole="alert" style={estilos.texto}>{erro}</Text>}
      </View>
      <Botao titulo="Ver resumo" aoPressionar={verResumo} />
    </Tela>
  );
}

const opcao = StyleSheet.create({
  linha: {
    flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50, padding: 12,
    borderWidth: 1, borderColor: '#b5b5b5', borderRadius: 8,
  },
  selecionada: { borderColor: '#242424', backgroundColor: '#f4f4f4' },
  nome: { flex: 1 },
  circulo: {
    width: 18, height: 18, borderRadius: 9, borderColor: '#555555', borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  ponto: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#242424' },
});
