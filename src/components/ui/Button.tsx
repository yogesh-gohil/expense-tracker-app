import { Pressable, Text } from 'react-native';

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
};

export default function Button({
  label,
  onPress,
  disabled = false,
  variant = 'primary',
}: ButtonProps) {
  const baseStyles = 'rounded-xl px-4 py-3 items-center';
  const primaryStyles = 'bg-slate-900';
  const secondaryStyles = 'bg-slate-100';
  const disabledStyles = 'opacity-60';
  const textStyles = variant === 'primary' ? 'text-white' : 'text-slate-800';

  return (
    <Pressable
      className={`${baseStyles} ${
        variant === 'primary' ? primaryStyles : secondaryStyles
      } ${disabled ? disabledStyles : ''}`}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className={`text-base font-semibold ${textStyles}`}>{label}</Text>
    </Pressable>
  );
}
