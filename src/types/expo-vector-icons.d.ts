declare module '@expo/vector-icons' {
  import { Component } from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export const Ionicons: React.ComponentType<IconProps>;
  export const MaterialIcons: React.ComponentType<IconProps>;
  export const FontAwesome: React.ComponentType<IconProps>;
  // Add other icon sets if needed
}
