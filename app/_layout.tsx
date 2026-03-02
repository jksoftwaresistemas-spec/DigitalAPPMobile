import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          // Isso remove a barra de navegação padrão de TODAS as telas do Stack
          // permitindo que sua topNav personalizada apareça sozinha
          headerShown: false, 
        }}
      >
        {/* O (tabs) cuida da navegação inferior */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        
        {/* Tela de login registrada sem cabeçalho nativo */}
        <Stack.Screen 
          name="login" 
          options={{ 
            presentation: 'modal', // Mantém o efeito de subir como um slide
            headerShown: false    // Garante que o cabeçalho nativo não apareça aqui
          }} 
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}