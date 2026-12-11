import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../lib/theme';

// Form building blocks for the Check In and Sign In screens. Both show an error message underneath
// when `error` is a non-empty string, and nothing when it's empty or missing.

// A labelled text input. Any other props (value, onChangeText, keyboardType, placeholder...)
// are passed straight to the TextInput.
export function FormField({ label, error, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        placeholderTextColor={colors.textMuted}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

// A labelled row of buttons where one option can be selected.
//   options   array of values to choose from, e.g. ['Fiction', 'Reference'] or [1, 2, 3, 4, 5]
//   value     the selected option, or '' when nothing is selected
//   onChange  called with the option the user pressed
export function ChoiceChips({ label, options, value, onChange, error }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.chipRow}>
        {options.map((option) => {
          const isSelected = option === value;
          return (
            <Pressable
              key={String(option)}
              style={[styles.chip, isSelected ? styles.chipSelected : null]}
              onPress={() => onChange(option)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <Text style={[styles.chipLabel, isSelected ? styles.chipLabelSelected : null]}>
                {String(option)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  input: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.onAccent,
  },
  inputError: {
    borderColor: colors.error,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    backgroundColor: colors.onAccent,
  },
  chipSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  chipLabel: {
    fontSize: 14,
    color: colors.text,
  },
  chipLabelSelected: {
    fontWeight: '700',
    color: colors.onAccent,
  },
  error: {
    fontSize: 13,
    color: colors.error,
  },
});
