import React from 'react';
import { Text, TextProps } from 'react-native';

import { colors } from '@/constants/theme';

type TypoProps = TextProps & { children: React.ReactNode };

export function DisplayNumber({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceMono-Bold', fontSize: 40, color: colors.lime }, style]}>{children}</Text>;
}

export function MonoLg({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceMono-Bold', fontSize: 28, color: colors.textPrimary }, style]}>{children}</Text>;
}

export function MonoMd({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceMono-Bold', fontSize: 20, color: colors.textPrimary }, style]}>{children}</Text>;
}

export function MonoSm({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceMono-Bold', fontSize: 14, color: colors.textPrimary }, style]}>{children}</Text>;
}

export function Title({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceGrotesk-Bold', fontSize: 20, color: colors.textPrimary }, style]}>{children}</Text>;
}

export function Heading({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceGrotesk-SemiBold', fontSize: 15, color: colors.textPrimary }, style]}>{children}</Text>;
}

export function Body({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceGrotesk-Regular', fontSize: 13, color: colors.textSecondary }, style]}>{children}</Text>;
}

export function Label({ style, children, ...p }: TypoProps) {
  return (
    <Text {...p} style={[{ fontFamily: 'SpaceGrotesk-Medium', fontSize: 9, color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase' }, style]}>
      {children}
    </Text>
  );
}

export function Caption({ style, children, ...p }: TypoProps) {
  return <Text {...p} style={[{ fontFamily: 'SpaceGrotesk-Regular', fontSize: 10, color: colors.textMuted }, style]}>{children}</Text>;
}
