import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  TextInputProps,
} from 'react-native';
import { colors } from '../theme/colors';

interface PasswordInputProps extends Omit<TextInputProps, 'secureTextEntry'> {
  error?: string;
}

export function PasswordInput({ error, style, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <View style={[styles.inputWrap, error ? styles.inputError : null]}>
        <TextInput
          {...props}
          style={[styles.input, style]}
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={!visible}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TouchableOpacity
          onPress={() => setVisible((v) => !v)}
          style={styles.eyeButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
        >
          <Ionicons
            name={visible ? 'eye-off-outline' : 'eye-outline'}
            size={22}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      </View>
      {error ? (
        <View style={styles.errorWrap}>
          <Ionicons name="alert-circle" size={14} color={colors.error} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingHorizontal: 16,
    minHeight: 52,
  },
  inputError: { borderColor: colors.error, backgroundColor: '#fef2f2' },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    paddingVertical: 14,
    paddingRight: 8,
  },
  eyeButton: { padding: 4 },
  errorWrap: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 4 },
  errorText: { flex: 1, fontSize: 13, color: colors.error },
});
