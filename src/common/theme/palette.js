const validatedColor = (color) => (/^#([0-9A-Fa-f]{3}){1,2}$/.test(color) ? color : null);

const light = {
  background: {
    default: '#F2F4F1',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#101915',
    secondary: '#6B7A70',
  },
  divider: '#DFE5E0',
  primary: {
    main: '#0C6B4E',
    light: '#2E8F6E',
    dark: '#08543D',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#0C6B4E',
    light: '#2E8F6E',
    dark: '#08543D',
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#12805C',
    light: '#DDF1E6',
    dark: '#0B5E43',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#B7791F',
    light: '#FDF0D5',
    dark: '#8A5A15',
    contrastText: '#FFFFFF',
  },
  error: {
    main: '#C93A3A',
    light: '#FBE4E4',
    dark: '#9C2B2B',
    contrastText: '#FFFFFF',
  },
  info: {
    main: '#2E6BE6',
    light: '#E1EBFD',
    dark: '#2253B5',
    contrastText: '#FFFFFF',
  },
  neutral: {
    main: '#8AA096',
  },
  geometry: {
    main: '#3bb2d0',
  },
  alwaysDark: {
    main: '#0C1A14',
  },
  sidebar: {
    main: '#0C1A14',
    contrastText: '#D7E2DA',
    muted: '#8AA096',
  },
  accent: {
    main: '#D8F34E',
    contrastText: '#0C1A14',
  },
  line: {
    main: '#E2E8E3',
  },
};

const dark = {
  background: {
    default: '#0B120F',
    paper: '#121C17',
  },
  text: {
    primary: '#E8F0EB',
    secondary: '#9CB0A5',
  },
  divider: '#26362E',
  primary: {
    main: '#3DBE8E',
    light: '#6BD9B2',
    dark: '#2A9870',
    contrastText: '#06120D',
  },
  secondary: {
    main: '#3DBE8E',
    light: '#6BD9B2',
    dark: '#2A9870',
    contrastText: '#06120D',
  },
  success: {
    main: '#34D399',
    light: '#123527',
    dark: '#1FA97A',
    contrastText: '#06120D',
  },
  warning: {
    main: '#F2B84B',
    light: '#3A2C12',
    dark: '#C99433',
    contrastText: '#241704',
  },
  error: {
    main: '#F87171',
    light: '#3B1A1A',
    dark: '#D45A5A',
    contrastText: '#2A0B0B',
  },
  info: {
    main: '#60A5FA',
    light: '#172A45',
    dark: '#4585D6',
    contrastText: '#07101F',
  },
  neutral: {
    main: '#8AA096',
  },
  geometry: {
    main: '#3bb2d0',
  },
  alwaysDark: {
    main: '#0C1A14',
  },
  sidebar: {
    main: '#07100C',
    contrastText: '#D7E2DA',
    muted: '#7C9187',
  },
  accent: {
    main: '#D8F34E',
    contrastText: '#0C1A14',
  },
  line: {
    main: '#26362E',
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
