import { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Device from 'expo-device';
import * as ImagePicker from 'expo-image-picker'; // already installed, with its plugin in app.json
import { colors } from '../lib/theme';

// A photo of the book's condition when it came back, taken with the camera.
//
// This is a controlled component, like a TextInput with `value` and `onChangeText`:
//   photo     the current photo, { uri, takenAt }, or null when there isn't one
//   onChange  call it with a new photo, or with null to remove the photo
// The Check In screen keeps the photo in its own state, and this component only shows it and
// reports changes.

// Done for you: turns an ISO date string into something like "3:42 PM".
function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function ConditionPhoto({ photo, onChange }) {
  const [errorMessage, setErrorMessage] = useState('');
  const [permission, requestPermission] = ImagePicker.useCameraPermissions();

  async function takePhoto() {
    setErrorMessage('');

    // Done for you: the iOS Simulator has no camera, and opening it there can crash the app.
    if (Platform.OS === 'ios' && !Device.isDevice) {
      setErrorMessage('The iOS Simulator has no camera. Test the camera on a phone, the Android emulator or the browser.');
      return;
    }

    // 4.2 Ask for camera permission with ImagePicker.requestCameraPermissionsAsync(). It resolves
    //     with an object whose `granted` field says whether the app can use the camera.
    if (permission.canAskAgain || !permission) {
      await requestPermission();
    };
    //     - Not granted: show a message with setErrorMessage, saying the photo needs camera access
    //       and that the book can still be checked in without one. Then stop.
    if (!permission.granted) {
      setErrorMessage("Setting a condition photo requires camera access. Books can still be checked in without an image.");
      return;
    };
    //     - Granted: open the camera with
    //         ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 })
    try {
      const result = await ImagePicker.launchCameraAsync({ mediaTypes: ["images"], quality: 0.7 });
    //       It resolves with { canceled, assets }. When `canceled` is false, the photo is
    //       assets[0].uri. Call onChange with the result object:
    //         { uri: <the photo's uri>, takenAt: new Date().toISOString() }
    if (!result.canceled) {
      onChange({
        uri: result.assets[0].uri,
        takenAt: new Date().toISOString(),
      });
    };
    //       When `canceled` is true, the user closed the camera without a photo. That isn't an
    //       error: do nothing, so any photo that was already there stays.
    //     - Wrap the camera call in try/catch. If it throws (for example, an emulator with no
    //       camera), show `The camera couldn't open: ${error.message}` with setErrorMessage.
    //
    } catch (error) {
      setErrorMessage(`The camera couldn't open: ${error.message}`);
    };
    //     Lesson 19 (06 - hardware/ex01 - camera intro, part 1) builds almost exactly this.
  }

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Condition photo (optional)</Text>
      <Text style={styles.body}>
        A photo of the book as it came back. If a patron later says the damage was already there, or
        the book goes for repair, the photo is the record of what it looked like at the desk.
      </Text>

      {photo ? (
        <>
          <Image source={{ uri: photo.uri }} style={styles.preview} />
          <Text style={styles.result}>Condition photo taken at {formatTime(photo.takenAt)}</Text>
        </>
      ) : (
        <View style={[styles.preview, styles.empty]}>
          <Text style={styles.emptyText}>No photo yet</Text>
        </View>
      )}

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonLabel}>{photo ? 'Retake photo' : 'Take photo'}</Text>
        </Pressable>

        {photo && (
          <Pressable style={styles.secondaryButton} onPress={() => onChange(null)}>
            <Text style={styles.secondaryButtonLabel}>Remove</Text>
          </Pressable>
        )}
      </View>

      {errorMessage !== '' && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  title: { fontSize: 16, fontWeight: '800', color: colors.text },
  body: { fontSize: 14, lineHeight: 20, color: colors.textMuted },
  preview: { width: '100%', maxWidth: 360, aspectRatio: 4 / 3, borderRadius: 12, backgroundColor: colors.accentSoft },
  empty: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed' },
  emptyText: { fontSize: 14, color: colors.textMuted },
  result: { fontSize: 14, fontWeight: '700', color: colors.text },
  row: { flexDirection: 'row', gap: 10 },
  button: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.accent },
  buttonLabel: { fontSize: 14, fontWeight: '700', color: colors.onAccent },
  secondaryButton: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.accentSoft },
  secondaryButtonLabel: { fontSize: 14, fontWeight: '700', color: colors.accent },
  errorText: { fontSize: 13, color: colors.error },
});
