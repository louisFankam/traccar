import { useMediaQuery } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { makeStyles } from 'tss-react/mui';

const ROUTE = 'M60 322C140 306 240 352 380 300S540 230 600 245';

const useStyles = makeStyles()((theme) => ({
  root: {
    position: 'relative',
    width: '100%',
    aspectRatio: '4 / 3.3',
    borderRadius: 24,
    overflow: 'hidden',
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.raised,
    boxShadow: `0 24px 60px ${alpha(theme.palette.common.black, theme.palette.mode === 'dark' ? 0.4 : 0.1)}`,
  },
  map: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
  },
  panel: {
    position: 'absolute',
    top: theme.spacing(2),
    left: theme.spacing(2),
    width: '48%',
    maxWidth: 220,
    padding: theme.spacing(1.5),
    borderRadius: 16,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
  },
  panelHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: theme.spacing(1),
    fontSize: '0.8125rem',
    fontWeight: 600,
  },
  count: {
    color: theme.palette.text.secondary,
    fontWeight: 500,
    fontVariantNumeric: 'tabular-nums',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(0.75, 0),
    fontSize: '0.8125rem',
    borderTop: `1px solid ${theme.palette.divider}`,
  },
  rowName: {
    flex: 1,
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  rowState: {
    [theme.breakpoints.down('sm')]: {
      display: 'none',
    },
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    flexShrink: 0,
  },
  card: {
    position: 'absolute',
    right: theme.spacing(2),
    bottom: theme.spacing(2),
    padding: theme.spacing(1.5, 2),
    borderRadius: 16,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    minWidth: 168,
  },
  cardName: {
    fontWeight: 600,
    fontSize: '0.875rem',
  },
  cardPlace: {
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(1),
  },
  cardSpeed: {
    display: 'flex',
    alignItems: 'baseline',
    gap: theme.spacing(0.75),
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  },
  speedValue: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.5rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    color: theme.palette.text.primary,
    fontVariantNumeric: 'tabular-nums',
  },
}));

const FleetPreview = ({ text }) => {
  const { classes } = useStyles();
  const theme = useTheme();
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');

  const road = theme.palette.background.paper;
  const edge = theme.palette.divider;
  const online = theme.palette.success.main;
  const offline = theme.palette.neutral.main;
  const states = [online, online, offline, online];
  const stateLabels = [text.moving, text.online, text.offline, text.moving];

  return (
    <div className={classes.root} role="img" aria-label={text.selected}>
      <svg
        className={classes.map}
        viewBox="0 0 640 480"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M480 500C520 430 600 420 680 380V500Z"
          fill={alpha(theme.palette.info.main, 0.14)}
        />
        <rect
          x="230"
          y="150"
          width="120"
          height="80"
          rx="14"
          fill={alpha(theme.palette.success.main, 0.12)}
        />
        <g fill="none" strokeLinecap="round">
          {[
            'M-20 330C120 300 240 360 380 300S560 220 680 250',
            'M150 -20C170 120 130 260 190 500',
            'M420 -20C400 100 470 220 450 500',
            'M-20 120C140 140 300 60 680 120',
          ].map((d) => (
            <g key={d}>
              <path d={d} stroke={edge} strokeWidth="17" />
              <path d={d} stroke={road} strokeWidth="14" />
            </g>
          ))}
        </g>
        <path
          d={ROUTE}
          fill="none"
          stroke={theme.palette.text.primary}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 8"
        />
        {[
          [170, 100, online],
          [440, 410, online],
          [300, 62, offline],
          [95, 236, offline],
        ].map(([x, y, color]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="8" fill={alpha(color, 0.2)} />
            <circle cx={x} cy={y} r="4.5" fill={color} stroke={road} strokeWidth="2" />
          </g>
        ))}
        <g>
          <circle r="16" fill={alpha(theme.palette.accent.main, 0.25)}>
            {!still && (
              <>
                <animate attributeName="r" values="12;22;12" dur="2.4s" repeatCount="indefinite" />
                <animate
                  attributeName="opacity"
                  values="1;0.2;1"
                  dur="2.4s"
                  repeatCount="indefinite"
                />
              </>
            )}
            {!still && <animateMotion dur="14s" repeatCount="indefinite" path={ROUTE} rotate="0" />}
            {still && <set attributeName="cx" to="600" />}
            {still && <set attributeName="cy" to="245" />}
          </circle>
          <circle
            r="7"
            fill={theme.palette.accent.main}
            stroke={theme.palette.text.primary}
            strokeWidth="2.5"
          >
            {!still && <animateMotion dur="14s" repeatCount="indefinite" path={ROUTE} rotate="0" />}
            {still && <set attributeName="cx" to="600" />}
            {still && <set attributeName="cy" to="245" />}
          </circle>
        </g>
      </svg>
      <div className={classes.panel}>
        <div className={classes.panelHead}>
          <span>{text.vehicles}</span>
          <span className={classes.count}>{text.names.length}</span>
        </div>
        {text.names.map((name, index) => (
          <div key={name} className={classes.row}>
            <span className={classes.dot} style={{ backgroundColor: states[index] }} />
            <span className={classes.rowName}>{name}</span>
            <span className={classes.rowState}>{stateLabels[index]}</span>
          </div>
        ))}
      </div>
      <div className={classes.card}>
        <div className={classes.cardName}>{text.selected}</div>
        <div className={classes.cardPlace}>{text.place}</div>
        <div className={classes.cardSpeed}>
          <span className={classes.speedValue}>54</span>
          <span>km/h</span>
        </div>
      </div>
    </div>
  );
};

export default FleetPreview;
