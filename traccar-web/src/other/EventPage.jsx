import { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';
import { Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useNavigate, useParams } from 'react-router-dom';
import { useAsyncTask } from '../reactHelper';
import { useTranslation } from '../common/components/LocalizationProvider';
import MapCamera from '../map/MapCamera';
import MapPositionMarkers from '../map/MapPositionMarkers';
import MapGeofence from '../map/MapGeofence';
import { formatNotificationTitle, formatTime } from '../common/util/formatter';
import fetchOrThrow from '../common/util/fetchOrThrow';
import MapScreen from '../ui/MapScreen';
import MapCard from '../ui/MapCard';

const useStyles = makeStyles()((theme) => ({
  summary: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    padding: theme.spacing(2),
  },
  device: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.0625rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
}));

const EventPage = () => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const t = useTranslation();

  const { id } = useParams();

  const [event, setEvent] = useState();
  const [position, setPosition] = useState();
  const [showCard, setShowCard] = useState(false);

  const device = useSelector((state) => (event ? state.devices.items[event.deviceId] : null));

  const formatType = (event) =>
    formatNotificationTitle(t, {
      type: event.type,
      attributes: {
        alarms: event.attributes.alarm,
      },
    });

  const onMarkerClick = useCallback(
    (positionId) => {
      setShowCard(Boolean(positionId));
    },
    [setShowCard],
  );

  useAsyncTask(
    async ({ signal }) => {
      if (id) {
        const response = await fetchOrThrow(`api/events/${id}`, { signal });
        setEvent(await response.json());
      }
    },
    [id],
  );

  useAsyncTask(
    async ({ signal }) => {
      if (event && event.positionId) {
        const response = await fetchOrThrow(`api/positions?id=${event.positionId}`, { signal });
        const positions = await response.json();
        if (positions.length > 0) {
          setPosition(positions[0]);
        }
      }
    },
    [event],
  );

  return (
    <MapScreen
      title={event ? formatType(event) : ''}
      onBack={() => navigate('/')}
      fit
      panel={
        event && (
          <div className={classes.summary}>
            {device && <Typography className={classes.device}>{device.name}</Typography>}
            {event.eventTime && (
              <Typography variant="body2" color="text.secondary">
                {formatTime(event.eventTime, 'seconds')}
              </Typography>
            )}
          </div>
        )
      }
      card={
        position &&
        showCard && (
          <MapCard
            deviceId={position.deviceId}
            position={position}
            onClose={() => setShowCard(false)}
          />
        )
      }
    >
      <MapGeofence />
      {position && (
        <MapPositionMarkers
          positions={[position]}
          onMarkerClick={onMarkerClick}
          titleField="fixTime"
        />
      )}
      {position && <MapCamera latitude={position.latitude} longitude={position.longitude} />}
    </MapScreen>
  );
};

export default EventPage;
