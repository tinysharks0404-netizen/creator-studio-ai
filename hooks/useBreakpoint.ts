import { useWindowDimensions } from 'react-native';

import { breakpoints, layout } from '@/constants/Colors';

export interface Breakpoint {
  width: number;
  height: number;
  isPhone: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  gutter: number;
}

export function useBreakpoint(): Breakpoint {
  const { width, height } = useWindowDimensions();
  const isDesktop = width >= breakpoints.desktop;
  const isTablet = width >= breakpoints.tablet && width < breakpoints.desktop;
  const isPhone = width < breakpoints.tablet;

  return {
    width,
    height,
    isPhone,
    isTablet,
    isDesktop,
    gutter: isDesktop
      ? layout.gutterDesktop
      : isTablet
        ? layout.gutterTablet
        : layout.gutterPhone,
  };
}
