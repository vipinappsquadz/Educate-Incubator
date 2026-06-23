// constants/colors.ts
export const Colors = {
  // Base colors
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  appBackground:"#FFFFFF",
  tabtitle:'#080E2B',
  tabinactive:'#808898',
  tabborder:'#C3D5DD',
  homebackground:"#F3F4F6",
  borderColor:"#E5E8E9",
  cardborder:'#B59131',
  // Background colors
  background: {
    primary: '#000000',
    overlay: 'rgba(0,0,0,0.75)',
    blurTint: 'hsla(0, 0%, 0%, 0.75)',
    glassTint: 'rgba(255,255,255,0.06)',
  },

  danger:'#FF3B30',
  orange:"#F5B82E",
  // Button colors
  button: {
    skip: {
      background: 'rgba(57, 57, 57, 0.15)',
      border: 'rgba(255,255,255,0.3)',
      text: '#FFFFFF',
    },
    next: {
      background: '#FFFFFF',
      text: 'black',
    },
  },
  
  // Pagination colors
  pagination: {
    active: '#FFFFFF',
    inactive: 'rgba(255,255,255,0.2)',
    wrapper: {
      start: 'rgba(248, 245, 245, 0.25)',
      end: 'rgba(0, 0, 0, 0.08)',
    },
  },
  
  // Text colors
  text: {
    primary: '#FFFFFF',
    secondary: 'rgba(255,255,255,0.85)',
    skip: '#FFFFFF',
    next: 'black',
  },
  
  // Gradient colors
  gradient: {
    blurOverlay: ['transparent', 'hsla(0, 0%, 0%, 0.75)'],
    pagination: ['rgba(248, 245, 245, 0.25)', 'rgba(0, 0, 0, 0.08)'],
  },

//// login screen 
title:'#151517',
subtitle:'#1A2E37',
placeholder:'#4D5D63',
border:'#CCD1D2',
btnBackground:'#0F2A3E',
subtitle2:'#667479',
arrowBack:'#F2F3F4',
primary:'#006A94',
placeholder2:'#A1A6B0',
lightgrey:"#F8F8F8"

} as const;

export type ColorType = typeof Colors;