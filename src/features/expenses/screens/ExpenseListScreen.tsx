import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, Text, View } from 'react-native';

import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import type { AppStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'ExpenseList'>;

export default function ExpenseListScreen({ navigation }: Props) {
  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-6 py-6">
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-semibold text-slate-900">Expenses</Text>
        <Button label="Add" variant="secondary" onPress={() => navigation.navigate('AddExpense')} />
      </View>

      <View className="mt-6 gap-4">
        <Card>
          <Text className="text-base font-semibold text-slate-800">No expenses yet</Text>
          <Text className="mt-2 text-sm text-slate-500">
            Start logging expenses to see them listed here.
          </Text>
          <View className="mt-4">
            <Button label="Add your first expense" onPress={() => navigation.navigate('AddExpense')} />
          </View>
        </Card>

        <Card>
          <Text className="text-sm text-slate-500">Sample item</Text>
          <Text className="mt-2 text-base font-semibold text-slate-800">Groceries</Text>
          <Text className="mt-1 text-sm text-slate-500">$0.00 • Food</Text>
          <View className="mt-4">
            <Button
              label="View detail"
              variant="secondary"
              onPress={() => navigation.navigate('ExpenseDetail', { id: 'sample' })}
            />
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}
