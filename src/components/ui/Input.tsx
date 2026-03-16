import { Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

type InputProps = TextInputProps & {
  label: string;
  error?: string;
};

export default function Input({ label, error, ...props }: InputProps) {
  return (
    <View className="mb-4">
      <Text className="mb-1 text-sm text-slate-600">{label}</Text>
      <TextInput
        {...props}
        className={`rounded-xl border px-3 py-3 text-base text-slate-900 ${
          error ? 'border-red-400' : 'border-slate-200'
        }`}
        placeholderTextColor="#94a3b8"
      />
      {error ? <Text className="mt-1 text-xs text-red-500">{error}</Text> : null}
    </View>
  );
}
