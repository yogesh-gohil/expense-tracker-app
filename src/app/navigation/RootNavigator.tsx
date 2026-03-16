import { Text, View } from 'react-native';

import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';
import useAuthBootstrap from '../../features/auth/hooks/useAuthBootstrap';
import { useAuthStore } from '../../features/auth/store/authStore';

export default function RootNavigator() {
  const isAuthenticated = useAuthStore((state) => Boolean(state.token));
  const bootstrapped = useAuthStore((state) => state.bootstrapped);
  useAuthBootstrap();

  if (!bootstrapped) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <Text className="text-sm font-medium text-slate-500">Loading...</Text>
      </View>
    );
  }

  return isAuthenticated ? <AppNavigator /> : <AuthNavigator />;
}
