import { FlatList, StyleSheet, View } from 'react-native';
import { useReturns } from '../context/ReturnsContext';
import ReturnCard from '../components/ReturnCard';
import { EmptyCard, ErrorCard, LoadingCard } from '../components/RequestStateCards';
import { screenStyles } from '../lib/theme';

// Lists the book returns.
// They come from the shared returns, so this screen doesn't fetch anything itself.

export default function ReturnsScreen() {
  const { records, isLoading, errorMessage, loadRecords } = useReturns();

  // 1.4 Right now the list always shows, even while loading or after an error. Show exactly one of:
  //   - <LoadingCard message="Loading returns..." />           while isLoading is true
  //   - <ErrorCard message={errorMessage} onRetry={loadRecords} />  when errorMessage isn't ''
  //   - <EmptyCard title="No returns yet." message="Books you check in will appear here." />
  //                                                            when there are no records
  //   - the FlatList below                                     otherwise
  //
  // app/desk-summary.js already does this for loading and errors. Use it as your example.
  return (
    <View style={[screenStyles.screen, styles.container]}>
      {isLoading ? (
              <LoadingCard message="Loading returns..." />
            ) : errorMessage !== '' ? (
              <ErrorCard message={errorMessage} onRetry={loadRecords} />
            ) : records.length() == 0 ? (
              <EmptyCard title="No returns yet." message="Books you check in will appear here." />
            ) : (
              <FlatList
                data={records}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => <ReturnCard bookReturn={item} />}
                contentContainerStyle={styles.listContent}
              />
            )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 16,
  },
  listContent: {
    gap: 12,
    paddingBottom: 24,
  },
});
