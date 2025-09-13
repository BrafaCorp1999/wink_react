import { Pressable, Text, ActivityIndicator, PressableProps } from 'react-native';
import React from 'react';
import { cn } from './cn';


interface Props extends PressableProps {
label: string;
variant?: 'solid' | 'outline' | 'ghost';
loading?: boolean;
}


export default function Button({ label, variant = 'solid', loading, className, ...props }: Props & { className?: string }) {
const base = 'px-5 py-3 rounded-full items-center justify-center';
const styles = {
solid: 'bg-brand-600 active:bg-brand-700',
outline: 'border border-brand-600',
ghost: 'bg-transparent',
}[variant];


return (
<Pressable accessibilityRole="button" className={cn(base, styles, className)} {...props}>
{loading ? (
<ActivityIndicator />
) : (
<Text className={cn('text-white font-semibold', variant !== 'solid' && 'text-brand-700')}>{label}</Text>
)}
</Pressable>
);
}