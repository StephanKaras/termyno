import { Stack } from 'expo-router';

export default function BookingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="select-time" />
      <Stack.Screen name="review" />
      <Stack.Screen name="confirmed" options={{ gestureEnabled: false }} />
    </Stack>
  );
}
