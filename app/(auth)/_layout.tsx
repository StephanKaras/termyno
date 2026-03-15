import { Stack } from 'expo-router';
import { Colors } from '@/lib/constants';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.surface },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="password" />
      <Stack.Screen name="create-account" />
    </Stack>
  );
}
