import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../lib/theme';

// One metric: a label, a value, and an optional note underneath.
export default function StatCard({ label, value, note }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      {note ? <Text style={styles.note}>{note}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexBasis: '47%',
    flexGrow: 1,
    gap: 4,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.accent,
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
  },
  note: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
