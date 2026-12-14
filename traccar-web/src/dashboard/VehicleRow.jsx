import { useDispatch, useSelector } from 'react-redux';
import { ButtonBase, Tooltip } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import ErrorOutlinedIcon from '@mui/icons-material/ErrorOutlined';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { devicesActions } from '../store';
import { formatAlarm, formatStatus, getBatteryStatus } from '../common/util/formatter';
import { speedFromKnots, speedUnitString } from '../common/util/converter';
import { useTranslation } from '../common/components/LocalizationProvider';
import { mapIconKey, mapIcons } from '../map/core/preloadImages';
import { useAdministrator } from '../common/util/permissions';
import { useAttributePreference } from '../common/util/preferences';
import EngineIcon from '../resources/images/data/engine.svg?react';
import mediaUrl from '../common/util/mediaUrl';
import GeofencesValue from '../common/components/GeofencesValue';
import DriverValue from '../common/components/DriverValue';
import StatusDot from './StatusDot';

dayjs.extend(relativeTime);

const useStyles = makeStyles()((theme) => ({
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    width: '100%',
    height: '100%',
    padding: theme.spacing(0, 2),
    textAlign: 'left',
    position: 'relative',
    transition: 'background-color 140ms',
    '&:hover': {
      backgroundColor: theme.palette.background.raised,
    },
    '&.Mui-disabled': {
      opacity: 0.5,
    },
  },
  selected: {
    backgroundColor: theme.palette.background.raised,
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: 14,
      bottom: 14,
      width: 3,
      borderRadius: '0 3px 3px 0',
      backgroundColor: theme.palette.accent.main,
    },
  },
  avatar: {
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: theme.palette.background.raised,
  },
  selectedAvatar: {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px ${theme.palette.divider}`,
  },
  icon: {
    width: 24,
    height: 24,
    objectFit: 'contain',
  },
  categoryIcon: {
    filter: theme.palette.mode === 'dark' ? 'brightness(0) invert(1)' : 'brightness(0)',
    opacity: 0.78,
  },
  text: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  name: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontWeight: 500,
    fontSize: '0.9375rem',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
    fontVariantNumeric: 'tabular-nums',
  },
  trailing: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    flexShrink: 0,
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
    fontVariantNumeric: 'tabular-nums',
  },
  on: {
    color: theme.palette.success.main,
  },
  off: {
    color: theme.palette.text.disabled,
  },
  alarm: {
    color: theme.palette.error.main,
  },
  success: {
    color: theme.palette.success.main,
  },
  warning: {
    color: theme.palette.warning.main,
  },
  error: {
    color: theme.palette.error.main,
  },
}));

const VehicleRow = ({ devices, index, style }) => {
  const { classes, cx } = useStyles();
  const dispatch = useDispatch();
  const t = useTranslation();

  const admin = useAdministrator();
  const selectedDeviceId = useSelector((state) => state.devices.selectedId);
  const speedUnit = useAttributePreference('speedUnit');

  const devicePrimary = useAttributePreference('devicePrimary', 'name');
  const deviceSecondary = useAttributePreference('deviceSecondary', '');

  const item = devices[index];
  const position = useSelector((state) => state.session.positions[item.id]);
  const selected = selectedDeviceId === item.id;

  const icon = mediaUrl(item.uniqueId, item.attributes?.deviceIcon);
  const fallbackIcon = mapIcons[mapIconKey(item.category)];

  const moving = item.status === 'online' && position?.speed > 1;
  const status =
    item.status === 'online' || !item.lastUpdate
      ? formatStatus(item.status, t)
      : dayjs(item.lastUpdate).fromNow();

  const attributes = position?.attributes || {};

  const fieldValue = (field) => {
    if (field === 'geofenceIds') {
      return position?.geofenceIds?.length ? (
        <GeofencesValue geofenceIds={position.geofenceIds} />
      ) : null;
    }
    if (field === 'driverUniqueId') {
      return attributes.driverUniqueId ? (
        <DriverValue driverUniqueId={attributes.driverUniqueId} />
      ) : null;
    }
    return item[field];
  };
  const secondary = deviceSecondary ? fieldValue(deviceSecondary) : null;
  const hasIgnition = Object.hasOwn(attributes, 'ignition');
  const battery = attributes.batteryLevel;

  return (
    <div style={style}>
      <ButtonBase
        className={cx(classes.row, selected && classes.selected)}
        onClick={() => dispatch(devicesActions.selectId(item.id))}
        disabled={!admin && item.disabled}
        aria-pressed={selected}
      >
        <span className={cx(classes.avatar, selected && classes.selectedAvatar)}>
          <img
            className={cx(classes.icon, !icon && classes.categoryIcon)}
            src={icon || fallbackIcon}
            alt=""
          />
        </span>
        <span className={classes.text}>
          <span className={classes.name}>{fieldValue(devicePrimary) ?? item.name}</span>
          <span className={classes.meta}>
            {secondary && <span>{secondary}</span>}
            <StatusDot status={item.status} live={moving} />
            <span>{status}</span>
            {moving && (
              <span>
                {`· ${Math.round(speedFromKnots(position.speed, speedUnit))} ${speedUnitString(speedUnit, t)}`}
              </span>
            )}
          </span>
        </span>
        <span className={classes.trailing}>
          {Object.hasOwn(attributes, 'alarm') && (
            <Tooltip title={`${t('eventAlarm')}: ${formatAlarm(attributes.alarm, t)}`}>
              <ErrorOutlinedIcon fontSize="small" className={classes.alarm} />
            </Tooltip>
          )}
          {hasIgnition && (
            <Tooltip title={`${t('positionIgnition')}: ${attributes.ignition ? '✓' : '–'}`}>
              <EngineIcon
                width={18}
                height={18}
                className={attributes.ignition ? classes.on : classes.off}
              />
            </Tooltip>
          )}
          {battery != null && (
            <Tooltip title={`${t('positionBatteryLevel')}: ${battery}%`}>
              <span
                className={classes[getBatteryStatus(battery)]}
              >{`${Math.round(battery)}%`}</span>
            </Tooltip>
          )}
        </span>
      </ButtonBase>
    </div>
  );
};

export default VehicleRow;
