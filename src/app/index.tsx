import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Botao, estilos, Tela } from '../components/Tela';

export default function Inicio() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [tentouEnviar, setTentouEnviar] = useState(false);

  function abrirBoasVindas() {
    const nomeInformado = nome.trim();
    if (!nomeInformado) {
      setTentouEnviar(true);
      return;
    }
    router.navigate({ pathname: '/boas-vindas', params: { nome: nomeInformado } });
  }

  return (
    <Tela>
      <Text accessibilityRole="header" style={estilos.titulo}>Como você se chama?</Text>
      <View style={estilos.grupo}>
        <Text style={estilos.rotulo}>Seu nome</Text>
        <TextInput
          accessibilityLabel="Seu nome"
          autoCapitalize="words"
          onChangeText={setNome}
          onSubmitEditing={abrirBoasVindas}
          placeholder="Digite seu nome"
          placeholderTextColor="#666666"
          returnKeyType="go"
          style={estilos.campo}
          value={nome}
        />
        {tentouEnviar && !nome.trim() && (
          <Text accessibilityRole="alert" style={estilos.texto}>Digite seu nome para continuar.</Text>
        )}
      </View>
      <Botao titulo="Continuar" aoPressionar={abrirBoasVindas} />
      <Botao titulo="Fazer um orçamento" secundario aoPressionar={() => router.navigate('/orcamento')} />
    </Tela>
  );
}
