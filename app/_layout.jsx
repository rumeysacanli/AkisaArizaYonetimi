import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#6D28D9' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Arıza Takip' }} />
      <Stack.Screen name="arizalar" options={{ title: 'Arıza Listesi' }} />
      <Stack.Screen name="ariza/[id]" options={{ title: 'Arıza Detayı' }} />
      <Stack.Screen name="yeni-ariza" options={{ title: 'Yeni Arıza' }} />
    </Stack>
  );
}