import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
// 4.1 Import ConditionPhoto from '../components/ConditionPhoto'.
import { ChoiceChips, FormField } from '../components/FormFields';
import ConditionPhoto from "../components/ConditionPhoto";
import { useReturns } from '../context/ReturnsContext';
import { colors, screenStyles } from '../lib/theme';
import { todayDate, validateReturn } from '../lib/validation';

// A form for checking in one returned book.
//
// A valid return is sent to the backend with addReturn(), which also adds it to the shared returns.

const COLLECTIONS = ['Fiction', 'Non-fiction', "Children's", 'Reference', 'Periodicals'];
const CONDITIONS = [1, 2, 3, 4, 5];
const TEST_PHOTO = { uri: 'https://picsum.photos/seed/book/800/600', takenAt: new Date().toISOString() }

export default function CheckInScreen() {
  // The form's draft values. Text fields hold exactly what was typed.
  const [date, setDate] = useState(todayDate());
  const [title, setTitle] = useState('');
  const [collection, setCollection] = useState('');
  const [lateFee, setLateFee] = useState('0');
  const [condition, setCondition] = useState('');
  const [notes, setNotes] = useState('');

  // 4.1 Keep the condition photo in state here, starting as null, the same way as the fields above.
  //     A photo looks like { uri, takenAt }.
  const [photo, setPhoto] = useState(null);

  // One message per invalid field, e.g. { title: "Enter the book's title." }. Empty when nothing is wrong.
  const [errors, setErrors] = useState({});

  // The last return that was saved, or null.
  const [savedReturn, setSavedReturn] = useState(null);

  const { addReturn } = useReturns();
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  async function handleSubmit() {
    const nextErrors = validateReturn({ date, title, collection, lateFee, condition, notes });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSavedReturn(null);
    setSaveError('');
    setIsSaving(true);

    try {
      const dynamicDetails = (photo) ? { conditionPhoto: photo }
                                     : {};
      const record = await addReturn({
        date: date.trim(),
        title: title.trim(),
        collection,
        lateFee: Number(lateFee),
        condition: Number(condition),
        notes: notes.trim(),
        // 4.3 Send the photo with the return, inside `details`, as details: { conditionPhoto: ... }.
        //     Only include it when there is a photo. With no photo, send an empty object: details: {}
        details: dynamicDetails,
      });
      setSavedReturn(record);
    } catch (error) {
      // Keep what the user typed, so they can fix it or try again.
      setSaveError(error.message);
      return;
    } finally {
      setIsSaving(false);
    }

    setDate(todayDate());
    setTitle('');
    setCollection('');
    setLateFee('0');
    setCondition('');
    setNotes('');
    // 4.3 Clear the photo too, so the next book starts without one. (When saving fails, the code
    //     above returns before this, so the photo is kept, like the other fields.)
    setPhoto(null);
  }

  return (
    <ScrollView
      style={screenStyles.screen}
      contentContainerStyle={screenStyles.content}
      keyboardShouldPersistTaps="handled"
    >
      {savedReturn !== null && (
        <View style={styles.confirmation}>
          <Text style={styles.confirmationTitle}>Checked in</Text>
          <Text style={screenStyles.body}>
            {savedReturn.title}, condition {savedReturn.condition}/5
          </Text>
        </View>
      )}

      <FormField
        label="Return date"
        value={date}
        onChangeText={setDate}
        placeholder="YYYY-MM-DD"
        error={errors.date}
      />
      <FormField
        label="Title"
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. Anne of Green Gables"
        error={errors.title}
      />
      <ChoiceChips
        label="Collection"
        options={COLLECTIONS}
        value={collection}
        onChange={setCollection}
        error={errors.collection}
      />
      <FormField
        label="Late fee ($)"
        value={lateFee}
        onChangeText={setLateFee}
        placeholder="e.g. 1.50"
        keyboardType="decimal-pad"
        error={errors.lateFee}
      />
      <ChoiceChips
        label="Condition (1 = needs repair, 5 = like new)"
        options={CONDITIONS}
        value={condition}
        onChange={setCondition}
        error={errors.condition}
      />
      <FormField
        label="Condition notes (optional)"
        value={notes}
        onChangeText={setNotes}
        placeholder="e.g. Spine cracked, coffee ring on back cover"
        multiline
      />

      {/* 4.1 Render <ConditionPhoto /> here, passing it the photo and the function that changes it. */}
      <ConditionPhoto
        value={photo}
        onChange={setPhoto}
      />

      {saveError !== '' && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>Couldn't check in the book: {saveError}</Text>
        </View>
      )}

      <Pressable
        style={[screenStyles.button, isSaving && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={isSaving}
      >
        <Text style={screenStyles.buttonLabel}>{isSaving ? 'Saving...' : 'Check in'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  errorBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: colors.errorBorder,
    borderRadius: 12,
    backgroundColor: colors.errorBackground,
  },
  errorText: {
    fontSize: 14,
    color: colors.error,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  confirmation: {
    gap: 4,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.successBorder,
    borderRadius: 16,
    backgroundColor: colors.successBackground,
  },
  confirmationTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.success,
  },
});
