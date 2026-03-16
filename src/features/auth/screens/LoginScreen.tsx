import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { ScrollView, Text, View } from 'react-native';
import { z } from 'zod';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { getApiBaseUrl } from '../../../services/api';
import useAuth from '../hooks/useAuth';
import type { AuthStackParamList } from '../../../app/navigation/types';
import type { LoginPayload } from '../types';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

type Navigation = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export default function LoginScreen() {
  const navigation = useNavigation<Navigation>();
  const { login, status, error } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    const payload: LoginPayload = {
      email: values.email,
      password: values.password,
    };

    login(payload);
  };

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="flex-grow">
      <View className="flex-1 px-6 pb-10 pt-12">
        <View className="mb-10">
          <View className="mb-6 h-16 w-16 rounded-2xl bg-slate-900" />
          <Text className="text-3xl font-semibold text-slate-900">Welcome back</Text>
          <Text className="mt-2 text-base text-slate-500">
            Sign in to track expenses and stay on budget.
          </Text>
        </View>

        <View className="rounded-3xl bg-white p-6 shadow-sm">
          <Text className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Your details
          </Text>

          <View className="mt-6">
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

            {error ? <Text className="mb-4 text-sm text-red-500">{error}</Text> : null}

            <Button
              label={status === 'loading' ? 'Signing in...' : 'Sign in'}
              onPress={handleSubmit(onSubmit)}
              disabled={status === 'loading'}
            />

            <Text className="mt-4 text-xs text-slate-400">
              API: {getApiBaseUrl()}
            </Text>
          </View>
        </View>

        <View className="mt-8 flex-row justify-center">
          <Text className="text-sm text-slate-500">New here?</Text>
          <Text
            className="ml-2 text-sm font-semibold text-slate-900"
            onPress={() => navigation.navigate('Register')}
          >
            Create account
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
