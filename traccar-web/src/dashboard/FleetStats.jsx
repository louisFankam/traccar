import { ButtonBase } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useSelector } from 'react-redux';
import { useTranslation } from '../common/components/LocalizationProvider';
import StatusDot from './StatusDot';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing(1),
  },
  tile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1.25, 1.5),
    borderRadius: 14,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    textAlign: 'left',
    transition: 'border-color 160ms, background-color 160ms',
    '&:hover': {
      borderColor: theme.palette.text.disabled,
    },
  },
  active: {
    borderColor: theme.palette.text.primary,
    backgroundColor: theme.palette.background.raised,
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
    whiteSpace: 'nowrap',
  },
  count: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.5rem',
    fontWeight: 600,
    lineHeight: 1,
    letterSpacing: '-0.02em',
    fontVariantNumeric: 'tabular-nums',
  },
}));

const FleetStats = ({ filter, setFilter }) => {
  const { classes, cx } = useStyles();
  const t = useTranslation();

  const devices = useSelector((state) => state.devices.items);

  const all = Object.values(devices);
  const count = (status) => all.filter((device) => device.status === status).length;

  const tiles = [
    { key: 'all', label: t('deviceTitle'), count: all.length, statuses: [] },
    {
      key: 'online',
      label: t('deviceStatusOnline'),
      count: count('online'),
      statuses: ['online'],
      status: 'online',
    },
    {
      key: 'offline',
      label: t('deviceStatusOffline'),
      count: count('offline') + count('unknown'),
      statuses: ['offline', 'unknown'],
      status: 'offline',
    },
  ];

  const isActive = (tile) =>
    tile.statuses.length === filter.statuses.length &&
    tile.statuses.every((status) => filter.statuses.includes(status));

  return (
    <div className={classes.root}>
      {tiles.map((tile) => (
        <ButtonBase
          key={tile.key}
          className={cx(classes.tile, isActive(tile) && classes.active)}
          aria-pressed={isActive(tile)}
          onClick={() => setFilter({ ...filter, statuses: isActive(tile) ? [] : tile.statuses })}
        >
          <span className={classes.label}>
            {tile.status && <StatusDot status={tile.status} live={tile.status === 'online'} />}
            {tile.label}
          </span>
          <span className={classes.count}>{tile.count}</span>
        </ButtonBase>
      ))}
    </div>
  );
};

export default FleetStats;
