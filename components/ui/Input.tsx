import { TextInput, View, TextInputProps } from 'react-native';
import React from 'react';
import { cn } from './cn';


export default function Input({ className, ...props }: TextInputProps & { className?: string }) {
return (
<View className={cn('border border-black/10 rounded-2xl px-4', className)}>
<TextInput
placeholderTextColor="#9CA3AF"
className="h-12 text-base"
{...props}
/>
</View>
);
}