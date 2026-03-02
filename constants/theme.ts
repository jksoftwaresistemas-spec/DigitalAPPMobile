// constants/themes.ts
import { Platform } from 'react-native';

// Suas cores de marca
const brandBlue = '#091e56';
const brandYellow = '#f3b41b';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#FFFFFF',
    tint: brandBlue, // Azul como cor de destaque no modo claro
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: brandBlue,
    primary: brandBlue,
    secondary: brandYellow,
  },
  dark: {
    text: '#ECEDEE',
    background: '#091e56', // Fundo azul escuro para o modo dark
    tint: brandYellow, // Amarelo como cor de destaque no modo dark
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: brandYellow,
    primary: brandYellow,
    secondary: brandBlue,
  },
};

export const Fonts = {
  // Definindo Poppins como a família principal
  sans: 'Poppins', 
  default: {
    regular: 'Poppins',
    medium: 'PoppinsMedium',
    bold: 'PoppinsBold',
  },
  ...Platform.select({
    ios: {
      sans: 'Poppins',
      serif: 'Georgia',
      rounded: 'Poppins',
      mono: 'Courier New',
    },
    default: {
      sans: 'Poppins',
      serif: 'serif',
      rounded: 'normal',
      mono: 'monospace',
    },
    web: {
      sans: "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      serif: "Georgia, 'Times New Roman', serif",
      rounded: "Poppins, 'SF Pro Rounded', sans-serif",
      mono: "SFMono-Regular, Consolas, 'Liberation Mono', monospace",
    },
  }),
};