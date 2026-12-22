import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../lib/theme';
import { REPAIR_THRESHOLD } from '../lib/metrics';

// One book return, as a card.
//
// Props:
//   bookReturn   { id, date, title, collection, lateFee, condition, notes, details }

export default function ReturnCard({ bookReturn }) {
  const { title, collection, date, condition, lateFee, notes, details } = bookReturn;
  const needsRepair = condition <= REPAIR_THRESHOLD;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        {lateFee > 0 ? <Text style={styles.fee}>${lateFee.toFixed(2)}</Text> : null}
      </View>

      <Text style={styles.meta}>
        {collection} · returned {date}
        {details.callNumber ? ` · ${details.callNumber}` : ''}
      </Text>

      <Text style={[styles.condition, needsRepair && styles.needsRepair]}>
        Condition {condition}/5{needsRepair ? ' · needs repair' : ''}
      </Text>

      {notes ? <Text style={styles.notes}>{notes}</Text> : null}

      {/* 4.4 When details.conditionPhoto exists, show it here: a small <Image> (styles.thumbnail is
          ready) and when it was taken, inside a <View style={styles.photoRow}>. Returns without a
          photo, like all the sample ones, should look the same as they do now.
          new Date(isoString).toLocaleString() turns takenAt into a readable date and time. */}
      {details.conditionPhoto && <View style={styles.photoRow}>
          <Image style={styles.thumbnail}
                 source={{ uri: details.conditionPhoto.uri, }} />
          <Text>Condition photo taken: {
            new Date(details.conditionPhoto.takenAt).toLocaleString()}
          </Text>
        </View>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 6,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  fee: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.accent,
  },
  meta: {
    flexShrink: 1,
    fontSize: 13,
    color: colors.textMuted,
  },
  condition: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  needsRepair: {
    color: colors.error,
  },
  notes: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  thumbnail: {
    width: 72,
    height: 54,
    borderRadius: 8,
    backgroundColor: colors.accentSoft,
  },
});
