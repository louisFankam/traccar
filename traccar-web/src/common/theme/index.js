import { useMemo } from 'react';
import { createTheme } from '@mui/material/styles';
import palette from './palette';
import dimensions from './dimensions';
import components from './components';

const headings =
  '"Bricolage Grotesque Variable", "Instrument Sans Variable", "Segoe UI", sans-serif';
const body = '"Instrument Sans Variable", "Segoe UI", Helvetica, Arial, sans-serif';

export default (server, darkMode, direction) =>
  useMemo(
    () =>
      createTheme({
        typography: {
          fontFamily: body,
          fontWeightRegular: 400,
          fontWeightMedium: 500,
          fontWeightBold: 700,
          h1: { fontFamily: headings, fontWeight: 600, letterSpacing: '-0.035em' },
          h2: { fontFamily: headings, fontWeight: 600, letterSpacing: '-0.03em' },
          h3: { fontFamily: headings, fontWeight: 600, letterSpacing: '-0.025em' },
          h4: { fontFamily: headings, fontWeight: 600, letterSpacing: '-0.02em' },
          h5: { fontFamily: headings, fontWeight: 600, letterSpacing: '-0.015em' },
          h6: {
            fontFamily: headings,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            fontSize: '1.125rem',
          },
          subtitle1: { fontWeight: 600 },
          subtitle2: { fontWeight: 600 },
          body1: { fontSize: '0.9375rem' },
          body2: { fontSize: '0.875rem' },
          button: { fontFamily: body, fontWeight: 600, textTransform: 'none' },
          caption: { fontSize: '0.75rem' },
          overline: { fontWeight: 600 },
        },
        palette: palette(server, darkMode),
        shape: {
          borderRadius: 10,
        },
        direction,
        dimensions,
        components,
      }),
    [server, darkMode, direction],
  );
