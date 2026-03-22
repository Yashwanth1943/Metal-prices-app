import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0f172a' },
          headerTintColor: '#f8fafc',
          contentStyle: { backgroundColor: '#0f172a' },
        }}>
        <Stack.Screen name="index" options={{ title: 'Live Metal Prices' }} />
        <Stack.Screen name="details" options={{ title: 'Metal Details' }} />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}
