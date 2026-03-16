import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddExpenseScreen from '../../features/expenses/screens/AddExpenseScreen';
import ExpenseDetailScreen from '../../features/expenses/screens/ExpenseDetailScreen';
import ExpenseListScreen from '../../features/expenses/screens/ExpenseListScreen';
import DashboardScreen from '../../features/dashboard/screens/DashboardScreen';
import type { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();
const headerTitleStyle = { fontSize: 18 };

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleStyle,
      }}
    >
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="ExpenseList" component={ExpenseListScreen} />
      <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
      <Stack.Screen name="ExpenseDetail" component={ExpenseDetailScreen} />
    </Stack.Navigator>
  );
}
