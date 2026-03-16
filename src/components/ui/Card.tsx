import { View } from 'react-native';
import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
};

export default function Card({ children }: CardProps) {
  return <View className="rounded-2xl bg-white p-4 shadow-sm">{children}</View>;
}
