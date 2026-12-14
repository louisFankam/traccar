import { useEffect } from 'react';
import { useTheme } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { map } from '../core/MapView';
import { interpolateTurbo } from '../../common/util/colors';
import { speedFromKnots, speedUnitString } from '../../common/util/converter';
import { useTranslation } from '../../common/components/LocalizationProvider';
import { useAttributePreference } from '../../common/util/preferences';

const gradientStops = Array.from({ length: 10 }, (_, i) => {
  const [r, g, b] = interpolateTurbo(i / 9);
  return `rgb(${r}, ${g}, ${b})`;
}).join(', ');

const useStyles = makeStyles()((theme) => ({
  legend: {
    '&&': {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.5),
      minWidth: 120,
      padding: theme.spacing(1, 1.5),
      borderRadius: 12,
      border: `1px solid ${theme.palette.divider}`,
      backgroundColor: theme.palette.background.paper,
      boxShadow: `0 6px 18px rgba(0, 0, 0, ${theme.palette.mode === 'dark' ? 0.4 : 0.1})`,
      color: theme.palette.text.secondary,
      fontSize: '0.75rem',
      lineHeight: 1.3,
    },
  },
  colorBar: {
    background: `linear-gradient(to right, ${gradientStops})`,
    height: 8,
    borderRadius: 4,
  },
}));

const MapSpeedLegend = ({ positions }) => {
  const theme = useTheme();
  const t = useTranslation();
  const speedUnit = useAttributePreference('speedUnit');
  const { classes, cx } = useStyles();

  useEffect(() => {
    if (!positions.length) return undefined;
    const maxSpeed = positions.reduce((a, p) => Math.max(a, p.speed), -Infinity);
    const minSpeed = positions.reduce((a, p) => Math.min(a, p.speed), Infinity);
    if (!maxSpeed) return undefined;

    let container;
    const control = {
      onAdd: () => {
        container = document.createElement('div');
        container.className = cx('maplibregl-ctrl', classes.legend);
        const colorBar = document.createElement('div');
        colorBar.className = classes.colorBar;
        const label = document.createElement('span');
        const min = Math.round(speedFromKnots(minSpeed, speedUnit));
        const max = Math.round(speedFromKnots(maxSpeed, speedUnit));
        label.textContent = `${min} - ${max} ${speedUnitString(speedUnit, t)}`;
        container.appendChild(colorBar);
        container.appendChild(label);
        return container;
      },
      onRemove: () => container?.remove(),
    };
    map.addControl(control, theme.direction === 'rtl' ? 'bottom-right' : 'bottom-left');
    return () => map.removeControl(control);
  }, [positions, speedUnit, t, theme.direction, classes.colorBar, classes.legend, cx]);

  return null;
};

export default MapSpeedLegend;
