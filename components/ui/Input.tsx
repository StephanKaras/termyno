import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  type TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, FontSize, FontWeight, Spacing } from '@/lib/constants';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
  leftElement?: React.ReactNode;
}

export function Input({
  label,
  error,
  isPassword,
  leftElement,
  value,
  onFocus,
  onBlur,
  style,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(isPassword);
  const hasValue = value && value.length > 0;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.focused,
          error ? styles.error : undefined,
        ]}
      >
        {leftElement && <View style={styles.leftElement}>{leftElement}</View>}
        <View style={styles.inputWrapper}>
          <Text
            style={[
              styles.label,
              (isFocused || hasValue) && styles.labelFloated,
            ]}
          >
            {label}
          </Text>
          <TextInput
            value={value}
            secureTextEntry={isSecure}
            placeholderTextColor={Colors.textTertiary}
            style={[styles.input, leftElement ? styles.inputWithLeft : undefined, style]}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            {...props}
          />
        </View>
        {isPassword && (
          <TouchableOpacity
            onPress={() => setIsSecure(!isSecure)}
            style={styles.eyeIcon}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={isSecure ? 'eye-outline' : 'eye-off-outline'}
              size={22}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: Spacing.lg },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    minHeight: 56,
    paddingHorizontal: Spacing.lg,
  },
  focused: { borderColor: Colors.borderFocus },
  error: { borderColor: Colors.error },
  leftElement: { marginRight: Spacing.sm },
  inputWrapper: { flex: 1, justifyContent: 'center', paddingVertical: Spacing.sm },
  label: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    position: 'absolute',
    top: 16,
    left: 0,
  },
  labelFloated: {
    fontSize: FontSize.xs,
    top: 4,
    color: Colors.textTertiary,
  },
  input: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.regular,
    paddingTop: 14,
    paddingBottom: 2,
    minHeight: 24,
  },
  inputWithLeft: { paddingTop: 0 },
  eyeIcon: { marginLeft: Spacing.sm },
  errorText: {
    fontSize: FontSize.xs,
    color: Colors.error,
    marginTop: Spacing.xs,
    marginLeft: Spacing.lg,
  },
});
