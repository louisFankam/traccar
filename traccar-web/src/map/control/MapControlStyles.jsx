import { GlobalStyles, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';

// Skins every maplibre control (zoom, compass, geolocate, draw, scale, attribution)
// with the SoamTrack surface language: rounded white surfaces, divider border, shadow.
const MapControlStyles = () => {
  const theme = useTheme();
  const { palette } = theme;
  const dark = palette.mode === 'dark';
  const border = `1px solid ${palette.divider}`;
  const shadow = `0 6px 18px rgba(0, 0, 0, ${dark ? 0.4 : 0.1})`;
  const accent = palette.accent.main;
  const group = '.maplibregl-ctrl.maplibregl-ctrl-group';
  const invert = dark ? { filter: 'invert(0.9) hue-rotate(180deg)' } : {};

  return (
    <GlobalStyles
      styles={{
        '.maplibregl-ctrl-top-left .maplibregl-ctrl': { margin: '12px 0 0 12px' },
        '.maplibregl-ctrl-top-right .maplibregl-ctrl': { margin: '12px 12px 0 0' },
        '.maplibregl-ctrl-bottom-left .maplibregl-ctrl': { margin: '0 0 12px 12px' },
        '.maplibregl-ctrl-bottom-right .maplibregl-ctrl': { margin: '0 12px 12px 0' },
        [group]: {
          backgroundColor: palette.background.paper,
          border,
          borderRadius: 12,
          boxShadow: shadow,
          overflow: 'hidden',
        },
        [`${group} button`]: {
          width: 36,
          height: 36,
          color: palette.text.primary,
        },
        [`${group} button + button`]: {
          borderTop: border,
        },
        [`${group} button:not(:disabled):hover`]: {
          backgroundColor: palette.background.raised,
        },
        [`${group} button svg`]: {
          color: 'inherit',
        },
        [`${group} button.active`]: {
          backgroundColor: alpha(accent, 0.2),
          color: palette.text.primary,
        },
        [`${group} .maplibregl-ctrl-zoom-in .maplibregl-ctrl-icon, ${group} .maplibregl-ctrl-zoom-out .maplibregl-ctrl-icon, ${group} .maplibregl-ctrl-compass .maplibregl-ctrl-icon, ${group} .maplibregl-ctrl-geolocate .maplibregl-ctrl-icon, ${group} .mapbox-gl-draw_ctrl-draw-btn`]:
          invert,
        [`${group} .mapbox-gl-draw_ctrl-draw-btn.active, ${group} .mapbox-gl-draw_ctrl-draw-btn.active:hover`]:
          {
            backgroundColor: alpha(accent, 0.25),
          },
        '.maplibregl-ctrl.maplibregl-ctrl-scale': {
          backgroundColor: alpha(palette.background.paper, 0.9),
          border,
          borderRadius: 8,
          color: palette.text.secondary,
          fontFamily: theme.typography.fontFamily,
          fontSize: 11,
          lineHeight: 1.5,
          padding: '0 8px',
        },
        '.maplibregl-ctrl.maplibregl-ctrl-attrib': {
          backgroundColor: alpha(palette.background.paper, 0.85),
          borderRadius: 8,
          color: palette.text.secondary,
          fontFamily: theme.typography.fontFamily,
        },
        '.maplibregl-ctrl-attrib a': { color: 'inherit' },
        '.maplibregl-ctrl-attrib.maplibregl-compact': {
          borderRadius: 14,
          border,
        },
        '.maplibregl-ctrl-attrib.maplibregl-compact-show': {
          backgroundColor: palette.background.paper,
        },
        '.maplibregl-popup-content': {
          backgroundColor: palette.background.paper,
          border,
          borderRadius: 12,
          boxShadow: shadow,
          color: palette.text.primary,
          fontFamily: theme.typography.fontFamily,
        },
        '.maplibregl-popup-anchor-top .maplibregl-popup-tip, .maplibregl-popup-anchor-top-left .maplibregl-popup-tip, .maplibregl-popup-anchor-top-right .maplibregl-popup-tip':
          { borderBottomColor: palette.background.paper },
        '.maplibregl-popup-anchor-bottom .maplibregl-popup-tip, .maplibregl-popup-anchor-bottom-left .maplibregl-popup-tip, .maplibregl-popup-anchor-bottom-right .maplibregl-popup-tip':
          { borderTopColor: palette.background.paper },
      }}
    />
  );
};

export default MapControlStyles;
