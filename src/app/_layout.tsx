import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function Layout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: '#202020',
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: '#ffffff' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Início' }} />
        <Stack.Screen name="boas-vindas" options={{ title: 'Boas-vindas' }} />
        <Stack.Screen name="orcamento" options={{ title: 'Orçamento' }} />
        <Stack.Screen name="resumo" options={{ title: 'Resumo do orçamento' }} />
      </Stack>
    </>
  );
}
