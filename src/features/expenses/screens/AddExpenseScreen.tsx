import { ScrollView, Text, View } from 'react-native';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

export default function AddExpenseScreen() {
  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-6 py-6">
      <Text className="text-2xl font-semibold text-slate-900">Add expense</Text>
      <Text className="mt-1 text-sm text-slate-500">
        Capture what you spent. Hook up the expense form next.
      </Text>

      <View className="mt-6">
        <Input label="Title" placeholder="Coffee" />
        <Input label="Amount" placeholder="$0.00" keyboardType="numeric" />
        <Input label="Category" placeholder="Food" />
        <Input label="Date" placeholder="YYYY-MM-DD" />
        <Input label="Description" placeholder="Optional note" />
        <Button label="Save expense" onPress={() => {}} />
      </View>
    </ScrollView>
  );
}
