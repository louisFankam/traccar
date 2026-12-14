import { IconButton, Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';
import MapView from '../map/core/MapView';
import MapPadding from '../map/MapPadding';
import MapScale from '../map/MapScale';
import MapCurrentLocation from '../map/MapCurrentLocation';
import MapGeocoder from '../map/control/MapGeocoder';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const useStyles = makeStyles()((theme) => ({
  root: {
    position: 'relative',
    height: '100%',
    overflow: 'hidden',
  },
  map: {
    position: 'absolute',
    inset: 0,
  },
  panel: {
    position: 'absolute',
    zIndex: 3,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    borderRadius: 20,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    boxShadow: `0 12px 32px rgba(0, 0, 0, ${theme.palette.mode === 'dark' ? 0.4 : 0.08})`,
    [theme.breakpoints.up('md')]: {
      top: theme.spacing(2),
      bottom: theme.spacing(2),
      left: theme.spacing(2),
      width: theme.dimensions.fleetPanelWidth,
    },
  },
  // Only as tall as its content on desktop (used by the replay player).
  fit: {
    [theme.breakpoints.up('md')]: {
      bottom: 'auto',
      maxHeight: `calc(100% - ${theme.spacing(4)})`,
    },
  },
  stack: {
    position: 'absolute',
    zIndex: 3,
    left: theme.spacing(1),
    right: theme.spacing(1),
    bottom: theme.spacing(1),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    maxHeight: '58%',
    pointerEvents: 'none',
    '& > *': {
      pointerEvents: 'auto',
    },
  },
  sheet: {
    position: 'static',
    maxHeight: '100%',
    minHeight: 0,
  },
  card: {
    position: 'absolute',
    zIndex: 4,
    left: `calc(${theme.dimensions.fleetPanelWidth} + ${theme.spacing(4)})`,
    bottom: theme.spacing(2),
    width: 380,
    maxHeight: `calc(100% - ${theme.spacing(4)})`,
    display: 'flex',
    '& > *': { width: '100%' },
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1.5, 1.5, 1.5, 1),
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.1875rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
  },
  body: {
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  },
}));

/**
 * Full-bleed map with a floating left panel (a bottom sheet on phones).
 * panel: panel body, map: layers rendered inside the map, card: optional floating card.
 * fit: size the panel to its content. locate: add the geolocate and search controls.
 */
const MapScreen = ({ title, actions, onBack, panel, card, fit, locate, children }) => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));

  const sheet = (
    <div className={cx(classes.panel, !desktop && classes.sheet, fit && classes.fit)}>
      <div className={classes.header}>
        <IconButton onClick={onBack || (() => navigate(-1))} aria-label="back">
          <ArrowBackIcon />
        </IconButton>
        <Typography component="h1" className={classes.title}>
          {title}
        </Typography>
        {actions && <div className={classes.actions}>{actions}</div>}
      </div>
      <div className={classes.body}>{panel}</div>
    </div>
  );

  return (
    <div className={classes.root}>
      <div className={classes.map}>
        <MapView>
          {desktop && <MapPadding start={parseInt(theme.dimensions.fleetPanelWidth, 10) + 16} />}
          {children}
        </MapView>
        <MapScale />
        {locate && (
          <>
            <MapCurrentLocation />
            <MapGeocoder />
          </>
        )}
      </div>
      {desktop ? (
        <>
          {sheet}
          {card && <div className={classes.card}>{card}</div>}
        </>
      ) : (
        <div className={classes.stack}>
          {card}
          {sheet}
        </div>
      )}
    </div>
  );
};

export default MapScreen;
