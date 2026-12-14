const validatedColor = (color) => (/^#([0-9A-Fa-f]{3}){1,2}$/.test(color) ? color : null);

// SoamTrack: warm paper, ink, and one signal colour (amber) used sparingly.
const light = {
  background: {
    default: '#F6F4EF',
    paper: '#FFFFFF',
    raised: '#EFECE5',
  },
  text: {
    primary: '#15171C',
    secondary: '#5C5F66',
    disabled: '#9A9CA2',
  },
  divider: 'rgba(21, 23, 28, 0.1)',
  primary: {
    main: '#15171C',
    light: '#3A3D45',
    dark: '#000000',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#15171C',
    light: '#3A3D45',
    dark: '#000000',
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#15803D',
    light: '#DCF2E3',
    dark: '#0F5F2D',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#B45309',
    light: '#FBEBD3',
    dark: '#8A3F07',
    contrastText: '#FFFFFF',
  },
  error: {
    main: '#C2362E',
    light: '#F9E1DF',
    dark: '#962923',
    contrastText: '#FFFFFF',
  },
  info: {
    main: '#2563B8',
    light: '#DEE9F8',
    dark: '#1B4A8C',
    contrastText: '#FFFFFF',
  },
  neutral: {
    main: '#8B8E95',
  },
  geometry: {
    main: '#3bb2d0',
  },
  alwaysDark: {
    main: '#14161B',
  },
  sidebar: {
    main: '#14161B',
    contrastText: '#E9E7E1',
    muted: '#8B8E95',
  },
  accent: {
    main: '#F2A20C',
    contrastText: '#15171C',
  },
  line: {
    main: 'rgba(21, 23, 28, 0.1)',
  },
};

const dark = {
  background: {
    default: '#0F1114',
    paper: '#16191E',
    raised: '#1E2228',
  },
  text: {
    primary: '#EDEBE5',
    secondary: '#A3A5AB',
    disabled: '#6C6F76',
  },
  divider: 'rgba(237, 235, 229, 0.1)',
  primary: {
    main: '#EDEBE5',
    light: '#FFFFFF',
    dark: '#C9C7C1',
    contrastText: '#15171C',
  },
  secondary: {
    main: '#EDEBE5',
    light: '#FFFFFF',
    dark: '#C9C7C1',
    contrastText: '#15171C',
  },
  success: {
    main: '#4ADE80',
    light: '#14301F',
    dark: '#22C55E',
    contrastText: '#0A1A10',
  },
  warning: {
    main: '#F4B13E',
    light: '#33250F',
    dark: '#D8921A',
    contrastText: '#241704',
  },
  error: {
    main: '#F87171',
    light: '#3A1B1B',
    dark: '#DC5555',
    contrastText: '#2A0B0B',
  },
  info: {
    main: '#7DA9EC',
    light: '#16263F',
    dark: '#5B8DD6',
    contrastText: '#07101F',
  },
  neutral: {
    main: '#8B8E95',
  },
  geometry: {
    main: '#3bb2d0',
  },
  alwaysDark: {
    main: '#14161B',
  },
  sidebar: {
    main: '#0A0B0E',
    contrastText: '#E9E7E1',
    muted: '#7B7E85',
  },
  accent: {
    main: '#F2A20C',
    contrastText: '#15171C',
  },
  line: {
    main: 'rgba(237, 235, 229, 0.1)',
  },
};

export default (server, darkMode) => {
  const base = darkMode ? dark : light;

  const primary = validatedColor(server?.attributes?.colorPrimary);
  const secondary = validatedColor(server?.attributes?.colorSecondary);

  return {
    mode: darkMode ? 'dark' : 'light',
    ...base,
    primary: primary ? { main: primary } : base.primary,
    secondary: secondary ? { main: secondary } : base.secondary,
  };
};
