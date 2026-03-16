import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, Text, View } from 'react-native';
import { z } from 'zod';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import useAuth from '../hooks/useAuth';
import type { AuthStackParamList } from '../../../app/navigation/types';
import type { RegisterPayload } from '../types';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Name should be at least 2 characters.'),
    email: z.string().email('Enter a valid email.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
    passwordConfirmation: z
      .string()
      .min(6, 'Password confirmation must be at least 6 characters.'),
  })
  .refine((values) => values.password === values.passwordConfirmation, {
    path: ['passwordConfirmation'],
    message: 'Passwords do not match.',
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

type Navigation = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export default function RegisterScreen() {
  const navigation = useNavigation<Navigation>();
  const { register, status, error } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      passwordConfirmation: '',
    },
  });

  const onSubmit = (values: RegisterFormValues) => {
    const payload: RegisterPayload = {
      name: values.name,
      email: values.email,
      password: values.password,
      passwordConfirmation: values.passwordConfirmation,
    };

    register(payload);
  };

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="flex-grow">
      <View className="flex-1 px-6 pb-10 pt-12">
        <View className="mb-10">
          <View className="mb-6 h-16 w-16 rounded-2xl bg-slate-900" />
          <Text className="text-3xl font-semibold text-slate-900">Create account</Text>
          <Text className="mt-2 text-base text-slate-500">
            Start tracking your expenses and build better habits.
          </Text>
        </View>

        <View className="rounded-3xl bg-white p-6 shadow-sm">
          <Text className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Profile details
          </Text>

          <View className="mt-6">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Full name"
                  placeholder="Jane Doe"
                  autoCapitalize="words"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.name?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Email"
                  placeholder="you@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Password"
                  placeholder="••••••••"
                  secureTextEntry
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="passwordConfirmation"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Confirm password"
                  placeholder="••••••••"
                  secureTextEntry
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.passwordConfirmation?.message}
                />
              )}
            />

            {error ? <Text className="mb-4 text-sm text-red-500">{error}</Text> : null}

            <Button
              label={status === 'loading' ? 'Creating account...' : 'Create account'}
              onPress={handleSubmit(onSubmit)}
              disabled={status === 'loading'}
            />
          </View>
        </View>

        <View className="mt-8 flex-row justify-center">
          <Text className="text-sm text-slate-500">Already have an account?</Text>
          <Text
            className="ml-2 text-sm font-semibold text-slate-900"
            onPress={() => navigation.navigate('Login')}
          >
            Sign in
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
