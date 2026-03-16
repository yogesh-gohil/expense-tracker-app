export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  Dashboard: undefined;
  ExpenseList: undefined;
  AddExpense: undefined;
  ExpenseDetail: { id: string };
};
