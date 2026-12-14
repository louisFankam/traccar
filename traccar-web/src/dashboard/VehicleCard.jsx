import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Button, IconButton, Link, Menu, MenuItem, Tooltip, Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import CloseIcon from '@mui/icons-material/Close';
import RouteOutlinedIcon from '@mui/icons-material/RouteOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useTranslation } from '../common/components/LocalizationProvider';
import RemoveDialog from '../common/components/RemoveDialog';
import PositionValue from '../common/components/PositionValue';
import usePositionAttributes from '../common/attributes/usePositionAttributes';
import { useDeviceReadonly, useRestriction } from '../common/util/permissions';
import { useAttributePreference } from '../common/util/preferences';
import { devicesActions } from '../store';
import { useCatch, useCatchCallback } from '../reactHelper';
import { formatStatus, getBatteryStatus } from '../common/util/formatter';
import { speedFromKnots, speedUnitString } from '../common/util/converter';
import fetchOrThrow from '../common/util/fetchOrThrow';
import StatusDot from './StatusDot';

dayjs.extend(relativeTime);

const SHOWN_ABOVE = ['speed', 'address', 'fixTime'];

const useStyles = makeStyles()((theme) => ({
  card: {
    display: 'flex',
    flexDirection: 'column',
    maxHeight: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    boxShadow: `0 16px 40px rgba(0, 0, 0, ${theme.palette.mode === 'dark' ? 0.45 : 0.12})`,
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing(1.5),
    padding: theme.spacing(2, 1.5, 1.5, 2),
  },
  title: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.1875rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  status: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    marginTop: 2,
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
  },
  body: {
    overflowY: 'auto',
    padding: theme.spacing(0, 2, 2),
  },
  metrics: {
    display: 'grid',
    gridAutoFlow: 'column',
    gridAutoColumns: '1fr',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(2),
  },
  metric: {
    padding: theme.spacing(1.25, 1.5),
    borderRadius: 14,
    backgroundColor: theme.palette.background.raised,
  },
  metricLabel: {
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  },
  metricValue: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 4,
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.375rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    fontVariantNumeric: 'tabular-nums',
  },
  unit: {
    fontFamily: theme.typography.fontFamily,
    fontSize: '0.75rem',
    fontWeight: 400,
    letterSpacing: 0,
    color: theme.palette.text.secondary,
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
  section: {
    marginBottom: theme.spacing(2),
  },
  sectionLabel: {
    marginBottom: 2,
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  },
  address: {
    fontSize: '0.9375rem',
    lineHeight: 1.45,
  },
  details: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    gap: theme.spacing(0.75, 2),
    margin: 0,
    fontSize: '0.875rem',
    '& dt': {
      color: theme.palette.text.secondary,
    },
    '& dd': {
      margin: 0,
      textAlign: 'right',
      fontVariantNumeric: 'tabular-nums',
      overflowWrap: 'anywhere',
    },
  },
  more: {
    display: 'inline-block',
    marginTop: theme.spacing(1.5),
    fontSize: '0.875rem',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1.5, 2),
    borderTop: `1px solid ${theme.palette.divider}`,
  },
  grow: {
    flex: 1,
  },
}));

const VehicleCard = ({ deviceId, position, onClose }) => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const t = useTranslation();

  const readonly = useRestriction('readonly');
  const deviceReadonly = useDeviceReadonly();

  const shareDisabled = useSelector((state) => state.session.server.attributes.disableShare);
  const user = useSelector((state) => state.session.user);
  const device = useSelector((state) => state.devices.items[deviceId]);

  const positionAttributes = usePositionAttributes(t);
  const positionItems = useAttributePreference(
    'positionItems',
    'fixTime,address,speed,totalDistance',
  );
  const speedUnit = useAttributePreference('speedUnit', 'kmh');
  const navigationAppLink = useAttributePreference('navigationAppLink');
  const navigationAppTitle = useAttributePreference('navigationAppTitle');

  const [anchorEl, setAnchorEl] = useState(null);
  const [removing, setRemoving] = useState(false);

  const handleRemove = useCatch(async (removed) => {
    if (removed) {
      const response = await fetchOrThrow('api/devices');
      dispatch(devicesActions.refresh(await response.json()));
    }
    setRemoving(false);
  });

  const handleGeofence = useCatchCallback(async () => {
    const response = await fetchOrThrow('api/geofences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: t('sharedGeofence'),
        area: `CIRCLE (${position.latitude} ${position.longitude}, 50)`,
      }),
    });
    const item = await response.json();
    await fetchOrThrow('api/permissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deviceId: position.deviceId, geofenceId: item.id }),
    });
    navigate(`/settings/geofence/${item.id}`);
  }, [navigate, position, t]);

  if (!device) {
    return null;
  }

  const attributes = position?.attributes || {};
  const battery = attributes.batteryLevel;
  const hasIgnition = Object.hasOwn(attributes, 'ignition');

  const rows = positionItems
    .split(',')
    .filter((key) => !SHOWN_ABOVE.includes(key))
    .filter((key) => position && (Object.hasOwn(position, key) || Object.hasOwn(attributes, key)));

  const seen =
    device.status === 'online' || !device.lastUpdate
      ? formatStatus(device.status, t)
      : dayjs(device.lastUpdate).fromNow();

  return (
    <div className={classes.card}>
      <div className={classes.header}>
        <div className={classes.title}>
          <div className={classes.name}>{device.name}</div>
          <div className={classes.status}>
            <StatusDot status={device.status} live={device.status === 'online'} />
            {seen}
          </div>
        </div>
        <IconButton size="small" onClick={onClose} aria-label="close">
          <CloseIcon fontSize="small" />
        </IconButton>
      </div>

      {position && (
        <div className={classes.body}>
          <div className={classes.metrics}>
            <div className={classes.metric}>
              <div className={classes.metricLabel}>{t('positionSpeed')}</div>
              <div className={classes.metricValue}>
                {Math.round(speedFromKnots(position.speed, speedUnit))}
                <span className={classes.unit}>{speedUnitString(speedUnit, t)}</span>
              </div>
            </div>
            {hasIgnition && (
              <div className={classes.metric}>
                <div className={classes.metricLabel}>{t('positionIgnition')}</div>
                <div className={cx(classes.metricValue, attributes.ignition && classes.success)}>
                  {attributes.ignition ? t('sharedYes') : t('sharedNo')}
                </div>
              </div>
            )}
            {battery != null && (
              <div className={classes.metric}>
                <div className={classes.metricLabel}>{t('positionBatteryLevel')}</div>
                <div className={cx(classes.metricValue, classes[getBatteryStatus(battery)])}>
                  {`${Math.round(battery)}%`}
                </div>
              </div>
            )}
          </div>

          <div className={classes.section}>
            <div className={classes.sectionLabel}>{t('positionAddress')}</div>
            <div className={classes.address}>
              <PositionValue position={position} property="address" />
            </div>
          </div>
          <div className={classes.section}>
            <div className={classes.sectionLabel}>{t('positionFixTime')}</div>
            <div className={classes.address}>
              <PositionValue position={position} property="fixTime" />
            </div>
          </div>

          {rows.length > 0 && (
            <dl className={classes.details}>
              {rows.map((key) => (
                <div key={key} style={{ display: 'contents' }}>
                  <dt>{positionAttributes[key]?.name || key}</dt>
                  <dd>
                    <PositionValue
                      position={position}
                      property={Object.hasOwn(position, key) ? key : null}
                      attribute={Object.hasOwn(position, key) ? null : key}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <Link className={classes.more} component={RouterLink} to={`/position/${position.id}`}>
            {t('sharedShowDetails')}
          </Link>
        </div>
      )}

      <div className={classes.actions}>
        <Button
          variant="outlined"
          color="primary"
          size="small"
          startIcon={<RouteOutlinedIcon />}
          onClick={() => navigate(`/replay?deviceId=${deviceId}`)}
          disabled={!position}
        >
          {t('reportReplay')}
        </Button>
        <Tooltip title={t('commandTitle')}>
          <span>
            <IconButton onClick={() => navigate(`/settings/device/${deviceId}/command`)}>
              <SendOutlinedIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
        <Tooltip title={t('sharedEdit')}>
          <span>
            <IconButton
              onClick={() => navigate(`/settings/device/${deviceId}`)}
              disabled={deviceReadonly}
            >
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
        <span className={classes.grow} />
        <Tooltip title={t('sharedExtra')}>
          <span>
            <IconButton onClick={(event) => setAnchorEl(event.currentTarget)}>
              <MoreHorizIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </div>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        {position && [
          <MenuItem
            key="video"
            onClick={() => navigate(`/stream?deviceId=${deviceId}`)}
            disabled={position.protocol !== 'jt808'}
          >
            {t('linkLiveVideo')}
          </MenuItem>,
          !readonly && (
            <MenuItem key="geofence" onClick={handleGeofence}>
              {t('sharedCreateGeofence')}
            </MenuItem>
          ),
          <MenuItem
            key="google"
            component="a"
            target="_blank"
            href={`https://www.google.com/maps/search/?api=1&query=${position.latitude}%2C${position.longitude}`}
          >
            {t('linkGoogleMaps')}
          </MenuItem>,
          <MenuItem
            key="apple"
            component="a"
            target="_blank"
            href={`https://maps.apple.com/?ll=${position.latitude},${position.longitude}`}
          >
            {t('linkAppleMaps')}
          </MenuItem>,
          <MenuItem
            key="street"
            component="a"
            target="_blank"
            href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${position.latitude}%2C${position.longitude}&heading=${position.course}`}
          >
            {t('linkStreetView')}
          </MenuItem>,
          navigationAppTitle && navigationAppLink && (
            <MenuItem
              key="nav"
              component="a"
              target="_blank"
              href={navigationAppLink
                .replace('{latitude}', position.latitude)
                .replace('{longitude}', position.longitude)}
            >
              {navigationAppTitle}
            </MenuItem>
          ),
          !shareDisabled && !user.temporary && (
            <MenuItem key="share" onClick={() => navigate(`/settings/device/${deviceId}/share`)}>
              {t('sharedShare')}
            </MenuItem>
          ),
        ]}
        <MenuItem onClick={() => setRemoving(true)} disabled={deviceReadonly}>
          <Typography color="error">{t('sharedRemove')}</Typography>
        </MenuItem>
      </Menu>
      <RemoveDialog
        open={removing}
        endpoint="devices"
        itemId={deviceId}
        onResult={(removed) => handleRemove(removed)}
      />
    </div>
  );
};

export default VehicleCard;
