import { StyleSheet } from 'react-native';

// Colours and screen-level styles shared by every screen and component.
export const colors = {
  background: '#f3f1ea',
  card: '#fbfaf5',
  border: '#d4d0c2',
  accent: '#2f5d50',
  accentSoft: '#e0e9e3',
  text: '#1c201e',
  textMuted: '#525a56',
  onAccent: '#fdfdfb',
  error: '#a63d2f',
  errorBackground: '#fff4f1',
  errorBorder: '#d3b3a8',
  success: '#2f6b3f',
  successBackground: '#eef7ef',
  successBorder: '#b5d3bb',
};

export const screenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
  },
  button: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.onAccent,
  },
});
