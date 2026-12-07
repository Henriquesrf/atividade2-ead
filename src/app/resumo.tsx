import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Botao, estilos, Tela } from '../components/Tela';
import { formatarPreco, lerQuantidade, totalEmCentavos, type Produto } from '../produtos';

function lerProduto(parametro: string | undefined): Produto | null {
  if (typeof parametro !== 'string') return null;
  try {
    const valor: unknown = JSON.parse(parametro);
    if (
      valor !== null && typeof valor === 'object' &&
      'nome' in valor && typeof valor.nome === 'string' && valor.nome.trim() &&
      'preco' in valor && typeof valor.preco === 'number' &&
      Number.isFinite(valor.preco) && valor.preco >= 0
    ) {
      return { nome: valor.nome, preco: valor.preco };
    }
  } catch {
    return null;
  }
  return null;
}

export default function Resumo() {
  const router = useRouter();
  const params = useLocalSearchParams<{ produto?: string; quantidade?: string }>();
  const produto = lerProduto(params.produto);
  const quantidade = lerQuantidade(params.quantidade);
  const centavos = produto ? totalEmCentavos(produto, quantidade) : NaN;

  if (!produto || !Number.isSafeInteger(centavos)) {
    return (
      <Tela>
        <Text accessibilityRole="alert" style={estilos.texto}>
          Para ver o resumo, escolha um produto e informe a quantidade.
        </Text>
        <Botao titulo="Ir para o orçamento" aoPressionar={() => router.dismissTo('/orcamento')} />
      </Tela>
    );
  }

  return (
    <Tela>
      <Text accessibilityRole="header" style={estilos.titulo}>{produto.nome}</Text>
      <View style={estilos.grupo}>
        <Text style={estilos.texto}>Preço unitário: {formatarPreco(produto.preco)}</Text>
        <Text style={estilos.texto}>Quantidade: {quantidade}</Text>
      </View>
      <View style={resumo.total}>
        <Text style={estilos.rotulo}>Total</Text>
        <Text style={estilos.titulo}>{formatarPreco(centavos / 100)}</Text>
      </View>
      <Botao titulo="Editar orçamento" secundario aoPressionar={() => router.dismissTo('/orcamento')} />
    </Tela>
  );
}

const resumo = StyleSheet.create({
  total: { gap: 4, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#cccccc' },
});
