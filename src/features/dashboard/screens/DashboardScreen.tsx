import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, Text, View } from 'react-native';

import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import type { AppStackParamList } from '../../../app/navigation/types';
import useAuth from '../../auth/hooks/useAuth';

type Props = NativeStackScreenProps<AppStackParamList, 'Dashboard'>;

export default function DashboardScreen({ navigation }: Props) {
  const { user, logout, status } = useAuth();

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-6 py-6">
      <Text className="text-2xl font-semibold text-slate-900">Hi {user?.name ?? 'there'}</Text>
      <Text className="mt-1 text-sm text-slate-500">Your spending snapshot.</Text>

      <View className="mt-6">
        <Card>
          <Text className="text-sm text-slate-500">Total spending this month</Text>
          <Text className="mt-2 text-3xl font-semibold text-slate-900">$0.00</Text>
          <Text className="mt-2 text-xs text-slate-400">Connect expenses to see totals.</Text>
        </Card>
      </View>

      <View className="mt-6">
        <Card>
          <Text className="text-sm font-semibold text-slate-800">Quick actions</Text>
          <View className="mt-4 gap-3">
            <Button label="View expenses" onPress={() => navigation.navigate('ExpenseList')} />
            <Button
              label="Add expense"
              variant="secondary"
              onPress={() => navigation.navigate('AddExpense')}
            />
          </View>
        </Card>
      </View>

      <View className="mt-6">
        <Button
          label={status === 'loading' ? 'Signing out...' : 'Sign out'}
          onPress={logout}
          disabled={status === 'loading'}
        />
      </View>
    </ScrollView>
  );
}
