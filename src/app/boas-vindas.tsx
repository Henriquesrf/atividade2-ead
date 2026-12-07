import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from 'react-native';
import { Botao, estilos, Tela } from '../components/Tela';

export default function BoasVindas() {
  const { nome } = useLocalSearchParams<{ nome?: string }>();
  const router = useRouter();
  const nomeRecebido = typeof nome === 'string' ? nome.trim() : '';

  return (
    <Tela>
      <Text accessibilityRole="header" style={estilos.titulo}>
        {nomeRecebido ? `Boas-vindas, ${nomeRecebido}!` : 'Boas-vindas!'}
      </Text>
      <Botao titulo="Fazer um orçamento" aoPressionar={() => router.navigate('/orcamento')} />
    </Tela>
  );
}
