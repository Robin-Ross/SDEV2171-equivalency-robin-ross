import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FormField } from '../components/FormFields';
import { useAuth } from '../context/AuthContext';
import { colors, screenStyles } from '../lib/theme';

// Done for you. Creates an account. Registering signs the new user in, so the guards move them to
// the Dashboard, the same as signing in.

export default function RegisterScreen() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRegister() {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await register({ name: name.trim(), email: email.trim(), password });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScrollView
      style={screenStyles.screen}
      contentContainerStyle={screenStyles.content}
      keyboardShouldPersistTaps="handled"
    >
      <FormField label="Name" value={name} onChangeText={setName} placeholder="Your name" autoComplete="name" />

      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <FormField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="At least 8 characters"
        autoComplete="new-password"
        secureTextEntry
      />

      {errorMessage !== '' && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      )}

      <Pressable
        style={[screenStyles.button, isSubmitting && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={isSubmitting}
      >
        <Text style={screenStyles.buttonLabel}>{isSubmitting ? 'Creating account...' : 'Create account'}</Text>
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
  link: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
    color: colors.accent,
  },
});
