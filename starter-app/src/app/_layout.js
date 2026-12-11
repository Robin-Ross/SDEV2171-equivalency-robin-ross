import { Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ReturnsProvider } from '../context/ReturnsContext';
import { colors } from '../lib/theme';

// Done for you. Signed-out users only get Sign In and Create Account. Signing in moves them to
// the Dashboard automatically.

export default function Layout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

// A separate component, so it renders inside AuthProvider and can call useAuth().
function RootNavigator() {
  const { isSignedIn, isRestoring } = useAuth();

  // Until the saved session has been checked, the app doesn't know whether to show the Dashboard
  // or Sign In, so it shows a spinner instead of either.
  if (isRestoring) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // ReturnsProvider sits inside AuthProvider, because it needs the token from useAuth().
  return (
    <ReturnsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Protected guard={isSignedIn}>
          <Stack.Screen name="index" options={{ title: 'Dashboard' }} />
          <Stack.Screen name="check-in" options={{ title: 'Check In a Book' }} />
          <Stack.Screen name="returns" options={{ title: 'Returns' }} />
          <Stack.Screen name="desk-summary" options={{ title: 'Desk Summary' }} />
        </Stack.Protected>

        <Stack.Protected guard={!isSignedIn}>
          <Stack.Screen name="login" options={{ title: 'Sign In' }} />
          <Stack.Screen name="register" options={{ title: 'Create Account' }} />
        </Stack.Protected>
      </Stack>
    </ReturnsProvider>
  );
}
