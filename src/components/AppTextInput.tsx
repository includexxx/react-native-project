import React from 'react';
import { StyleSheet, Text, TextInput, View, TextInputProps } from 'react-native';
import { colors } from '../theme/colors';

interface AppTextInputProps extends TextInputProps {
  error?: string;
}

export function AppTextInput({ error, style, ...props }: AppTextInputProps) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        {...props}
        style={[styles.input, error ? styles.inputError : null, style]}
        placeholderTextColor={colors.textSecondary}
      />
      {error ? (
        <View style={styles.errorWrap}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  input: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
    minHeight: 52,
  },
  inputError: { borderColor: colors.error, backgroundColor: '#fef2f2' },
  errorWrap: { marginTop: 6 },
  errorText: { fontSize: 13, color: colors.error },
});
