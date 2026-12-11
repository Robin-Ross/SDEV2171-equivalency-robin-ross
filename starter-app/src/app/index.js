import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useReturns } from '../context/ReturnsContext';
import StatCard from '../components/StatCard';
import { countNeedingRepair, countReturns } from '../lib/metrics';
import { colors, screenStyles } from '../lib/theme';

// Done for you. The Dashboard: who's signed in, a quick summary, and links to the other screens.

const SCREENS = [
  { route: '/check-in', title: 'Check In a Book', description: 'Record a book that just came back.' },
  { route: '/returns', title: 'Returns', description: 'Browse the books that came back.' },
  { route: '/desk-summary', title: 'Desk Summary', description: 'Late fees, condition and collections at a glance.' },
];

export default function DashboardScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { records, isLoading } = useReturns();

  return (
    <ScrollView style={screenStyles.screen} contentContainerStyle={screenStyles.content}>
      <StatusBar style="dark" />
      <Text style={screenStyles.title}>Returns Desk</Text>
      <Text style={screenStyles.body}>
        Signed in as {user.name} ({user.email})
      </Text>

      <View style={styles.summaryRow}>
        <StatCard label="Returned" value={isLoading ? '...' : countReturns(records)} />
        <StatCard label="Needs repair" value={isLoading ? '...' : countNeedingRepair(records)} />
      </View>

      {SCREENS.map((screen) => (
        <Pressable key={screen.route} style={styles.card} onPress={() => router.push(screen.route)}>
          <Text style={styles.cardTitle}>{screen.title}</Text>
          <Text style={screenStyles.body}>{screen.description}</Text>
        </Pressable>
      ))}

      <Pressable style={styles.signOutButton} onPress={signOut}>
        <Text style={styles.signOutLabel}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 4,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.accent,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
  },
  signOutButton: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  signOutLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.accent,
  },
});
