// components/FormField.tsx

import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { theme } from '@/features/utils/theme';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  textContentType?: TextInputProps['textContentType'];
  editable?: boolean;
  icon?: LucideIcon;
}

export default function FormField({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  error,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  autoComplete,
  textContentType,
  editable = true,
  icon: Icon,
}: FormFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.inputWrapper,
          error && styles.inputError,
          !editable && styles.inputDisabled,
        ]}
      >
        {Icon ? (
          <Icon
            size={19}
            color={error ? theme.error : theme.textMuted}
            strokeWidth={1.8}
          />
        ) : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          onBlur={onBlur}
          placeholder={placeholder}
          placeholderTextColor={theme.textMuted}
          style={styles.input}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          textContentType={textContentType}
          editable={editable}
          selectionColor={theme.primary}
          cursorColor={theme.primary}
        />
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 10,
  },
  label: {
    marginBottom: 8,
    color: theme.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  inputWrapper: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingHorizontal: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 34,
  },
  inputError: {
    backgroundColor: '#FEF2F2',
    borderColor: theme.error,
  },
  inputDisabled: {
    opacity: 0.6,
    backgroundColor: theme.bg,
  },
  input: {
    flex: 1,
    minHeight: Platform.OS === 'ios' ? 20 : 40,
    padding: 0,
    color: theme.text,
    fontSize: 15,
    fontWeight: '400',
  },
  errorText: {
    marginTop: 6,
    marginLeft: 2,
    color: theme.error,
    fontSize: 12,
    fontWeight: '500',
  },
});