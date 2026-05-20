import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { NativeBaseProvider } from "native-base";
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <NativeBaseProvider>
      <GluestackUIProvider mode="dark">
        <ThemeProvider
          value={colorScheme === 'light'
            ? DarkTheme
            : DefaultTheme
          }
        >
          <Stack>
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false }}
            />

            <Stack.Screen
              name="detail"
              options={{
                title: "Movie Details",
                headerTitleAlign: 'center',
                headerTintColor: '#ffffff',
                headerTitleStyle: {
                  color: '#ffffff',
                },
                headerStyle: {
                  backgroundColor: '#4279bd',
                },
              }}
            />
          </Stack>

          <StatusBar style="auto" />
        </ThemeProvider>
      </GluestackUIProvider>
    </NativeBaseProvider>
  );
}