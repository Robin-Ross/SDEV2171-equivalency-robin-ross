import { ScrollView, StyleSheet, View } from 'react-native';
import { useReturns } from '../context/ReturnsContext';
import StatCard from '../components/StatCard';
import { ErrorCard, LoadingCard } from '../components/RequestStateCards';
import {
  averageCondition,
  countNeedingRepair,
  countReturns,
  mostCommonCollection,
  totalLateFees,
} from '../lib/metrics';
import { screenStyles } from '../lib/theme';

// Done for you. Numbers calculated from the book returns.
// They come from the shared returns, so this screen doesn't fetch anything itself.
//
// This screen is also a worked example for step 1.3: look at how it picks between the loading
// card, the error card and the content.

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

export default function DeskSummaryScreen() {
  const { records, isLoading, errorMessage, loadRecords } = useReturns();

  return (
    <ScrollView style={screenStyles.screen} contentContainerStyle={screenStyles.content}>
      {isLoading ? (
        <LoadingCard message="Loading returns..." />
      ) : errorMessage !== '' ? (
        <ErrorCard message={errorMessage} onRetry={loadRecords} />
      ) : (
        <View style={styles.grid}>
          <StatCard label="Books returned" value={countReturns(records)} />
          <StatCard label="Late fees" value={formatMoney(totalLateFees(records))} />
          <StatCard label="Average condition" value={`${averageCondition(records).toFixed(1)} / 5`} />
          <StatCard label="Needs repair" value={countNeedingRepair(records)} note="Condition 1 or 2" />
          <StatCard label="Busiest collection" value={mostCommonCollection(records) || '-'} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
});
