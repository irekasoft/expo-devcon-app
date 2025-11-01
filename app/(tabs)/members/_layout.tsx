import { Stack } from 'expo-router';

export default function MembersLayout() {
  return (
    <Stack
    screenOptions={{
      headerShown: true,
    }}
    >
      {/* This Stack will render nested screens for members */}
      <Stack.Screen name="index" options={{ title: 'Members' }} />

      <Stack.Screen name="member-detail" options={{ title: 'Member Detail' }} />
    </Stack>
  );
}
