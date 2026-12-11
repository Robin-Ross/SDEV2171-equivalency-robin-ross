import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, screenStyles } from '../lib/theme';

// Cards for the three request states that aren't "here's the data".
// They only display what they're given. Your screen decides which one to show.

// Shown while a request is running.
export function LoadingCard({ message }) {
  return (
    <View style={styles.card}>
      <ActivityIndicator size="large" color={colors.accent} />
      <Text style={styles.title}>{message}</Text>
    </View>
  );
}

// Shown when a request fails. onRetry runs when the user presses Try again.
export function ErrorCard({ message, onRetry }) {
  return (
    <View style={[styles.card, styles.errorCard]}>
      <Text style={styles.title}>Couldn't load returns.</Text>
      <Text style={styles.body}>{message}</Text>
      <Pressable style={screenStyles.button} onPress={onRetry}>
        <Text style={screenStyles.buttonLabel}>Try again</Text>
      </Pressable>
    </View>
  );
}

// Shown when a request succeeds but there's nothing to show.
export function EmptyCard({ title, message }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.body}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 18,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  errorCard: {
    borderColor: colors.errorBorder,
    backgroundColor: colors.errorBackground,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
  },
});
