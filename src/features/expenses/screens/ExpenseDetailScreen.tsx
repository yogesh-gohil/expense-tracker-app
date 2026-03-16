import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, Text, View } from 'react-native';

import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';
import type { AppStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'ExpenseDetail'>;

export default function ExpenseDetailScreen({ route }: Props) {
  const { id } = route.params;

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-6 py-6">
      <Text className="text-2xl font-semibold text-slate-900">Expense detail</Text>
      <Text className="mt-1 text-sm text-slate-500">ID: {id}</Text>

      <View className="mt-6">
        <Card>
          <Text className="text-sm text-slate-500">Title</Text>
          <Text className="mt-2 text-lg font-semibold text-slate-900">Sample expense</Text>
          <Text className="mt-4 text-sm text-slate-500">Amount</Text>
          <Text className="mt-2 text-lg font-semibold text-slate-900">$0.00</Text>
          <Text className="mt-4 text-sm text-slate-500">Category</Text>
          <Text className="mt-2 text-lg font-semibold text-slate-900">Uncategorized</Text>
        </Card>
      </View>

      <View className="mt-6">
        <Button label="Edit expense" variant="secondary" onPress={() => {}} />
      </View>
    </ScrollView>
  );
}
