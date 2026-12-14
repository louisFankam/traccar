import { useState, useEffect, useRef, useCallback } from 'react';
import { Button, IconButton, Slider, Tooltip, Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import TuneIcon from '@mui/icons-material/Tune';
import DownloadIcon from '@mui/icons-material/Download';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MapOverlay from '../map/overlay/MapOverlay';
import MapRoutePath from '../map/MapRoutePath';
import MapRoutePoints from '../map/MapRoutePoints';
import MapPositionMarkers from '../map/MapPositionMarkers';
import { formatTime } from '../common/util/formatter';
import ReportFilter from '../reports/components/ReportFilter';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useCatchCallback } from '../reactHelper';
import MapCamera from '../map/MapCamera';
import MapGeofence from '../map/MapGeofence';
import PositionValue from '../common/components/PositionValue';
import usePositionAttributes from '../common/attributes/usePositionAttributes';
import fetchOrThrow from '../common/util/fetchOrThrow';
import MapScreen from '../ui/MapScreen';
import MapCard from '../ui/MapCard';

const SPEEDS = [1, 2, 4];

const useStyles = makeStyles()((theme) => ({
  form: {
    padding: theme.spacing(2),
  },
  player: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),
    padding: theme.spacing(2),
  },
  vehicle: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.0625rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  time: {
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
    fontVariantNumeric: 'tabular-nums',
  },
  metrics: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing(1),
  },
  metric: {
    padding: theme.spacing(1, 1.5),
    borderRadius: 12,
    backgroundColor: theme.palette.background.raised,
    minWidth: 0,
  },
  metricLabel: {
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  },
  metricValue: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.0625rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    fontVariantNumeric: 'tabular-nums',
    overflowWrap: 'anywhere',
  },
  slider: {
    '& .MuiSlider-thumb': {
      backgroundColor: theme.palette.accent.main,
    },
    '& .MuiSlider-track': {
      backgroundColor: theme.palette.accent.main,
      border: 'none',
    },
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
  },
  transport: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
  },
  play: {
    width: 44,
    height: 44,
    backgroundColor: theme.palette.accent.main,
    color: theme.palette.accent.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.accent.main,
      filter: 'brightness(0.95)',
    },
    '&.Mui-disabled': {
      backgroundColor: theme.palette.background.raised,
      color: theme.palette.text.disabled,
    },
  },
  counter: {
    minWidth: 56,
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
    fontVariantNumeric: 'tabular-nums',
  },
  speed: {
    minWidth: 48,
    borderRadius: 999,
  },
}));

const ReplayPage = () => {
  const t = useTranslation();
  const { classes } = useStyles();
  const timerRef = useRef();

  const [searchParams] = useSearchParams();

  const defaultDeviceId = useSelector((state) => state.devices.selectedId);
  const positionAttributes = usePositionAttributes(t);

  const [positions, setPositions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selectedDeviceId, setSelectedDeviceId] = useState(defaultDeviceId);
  const [showCard, setShowCard] = useState(false);
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const [playing, setPlaying] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const loaded = Boolean(from && to && !loading && positions.length);

  const deviceName = useSelector((state) => {
    if (selectedDeviceId) {
      const device = state.devices.items[selectedDeviceId];
      if (device) {
        return device.name;
      }
    }
    return null;
  });

  useEffect(() => {
    if (!from && !to) {
      setPositions([]);
    }
  }, [from, to, setPositions]);

  useEffect(() => {
    if (playing && positions.length > 0) {
      timerRef.current = setInterval(() => {
        setIndex((index) => index + 1);
      }, 500 / SPEEDS[speedIndex]);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [playing, positions, speedIndex]);

  useEffect(() => {
    if (index >= positions.length - 1) {
      clearInterval(timerRef.current);
      setPlaying(false);
    }
  }, [index, positions]);

  const onPointClick = useCallback(
    (_, index) => {
      setIndex(index);
    },
    [setIndex],
  );

  const onMarkerClick = useCallback(
    (positionId) => {
      setShowCard(!!positionId);
    },
    [setShowCard],
  );

  const onShow = useCatchCallback(
    async ({ deviceIds, from, to }) => {
      const deviceId = deviceIds.find(() => true);
      setLoading(true);
      setSelectedDeviceId(deviceId);
      const query = new URLSearchParams({ deviceId, from, to });
      try {
        const response = await fetchOrThrow(`api/positions?${query.toString()}`);
        setIndex(0);
        const positions = await response.json();
        setPositions(positions);
        if (!positions.length) {
          throw Error(t('sharedNoData'));
        }
        setFilterOpen(false);
      } finally {
        setLoading(false);
      }
    },
    [t],
  );

  const handleDownload = () => {
    const query = new URLSearchParams({ deviceId: selectedDeviceId, from, to });
    window.location.assign(`api/positions/kml?${query.toString()}`);
  };

  const current = positions[index];
  const showPlayer = loaded && !filterOpen;

  const actions = loaded && (
    <>
      <Tooltip title={t('reportExport')}>
        <IconButton onClick={handleDownload}>
          <DownloadIcon />
        </IconButton>
      </Tooltip>
      <IconButton onClick={() => setFilterOpen((open) => !open)}>
        <TuneIcon />
      </IconButton>
    </>
  );

  const panel = (
    <>
      {showPlayer && current && (
        <div className={classes.player}>
          <div>
            <Typography className={classes.vehicle}>{deviceName}</Typography>
            <Typography className={classes.time}>
              {formatTime(current.fixTime, 'seconds')}
            </Typography>
          </div>
          <div className={classes.metrics}>
            <div className={classes.metric}>
              <div className={classes.metricLabel}>{positionAttributes.speed?.name}</div>
              <div className={classes.metricValue}>
                <PositionValue position={current} property="speed" />
              </div>
            </div>
            <div className={classes.metric}>
              <div className={classes.metricLabel}>{positionAttributes.totalDistance?.name}</div>
              <div className={classes.metricValue}>
                <PositionValue position={current} attribute="totalDistance" />
              </div>
            </div>
          </div>
          <Slider
            className={classes.slider}
            max={positions.length - 1}
            step={null}
            marks={positions.map((_, index) => ({ value: index }))}
            value={index}
            onChange={(_, index) => setIndex(index)}
          />
          <div className={classes.controls}>
            <span className={classes.counter}>{`${index + 1}/${positions.length}`}</span>
            <div className={classes.transport}>
              <IconButton
                onClick={() => setIndex((index) => index - 1)}
                disabled={playing || index <= 0}
              >
                <SkipPreviousIcon />
              </IconButton>
              <IconButton
                className={classes.play}
                onClick={() => setPlaying(!playing)}
                disabled={index >= positions.length - 1}
              >
                {playing ? <PauseIcon /> : <PlayArrowIcon />}
              </IconButton>
              <IconButton
                onClick={() => setIndex((index) => index + 1)}
                disabled={playing || index >= positions.length - 1}
              >
                <SkipNextIcon />
              </IconButton>
            </div>
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              className={classes.speed}
              onClick={() => setSpeedIndex((speedIndex + 1) % SPEEDS.length)}
            >
              {`${SPEEDS[speedIndex]}x`}
            </Button>
          </div>
        </div>
      )}
      <div className={classes.form} style={{ display: showPlayer ? 'none' : 'block' }}>
        <ReportFilter onShow={onShow} deviceType="single" loading={loading} />
      </div>
    </>
  );

  return (
    <MapScreen
      title={t('reportReplay')}
      actions={actions}
      panel={panel}
      fit
      card={
        showCard &&
        current && (
          <MapCard
            deviceId={selectedDeviceId}
            position={current}
            onClose={() => setShowCard(false)}
          />
        )
      }
    >
      <MapOverlay />
      <MapGeofence />
      <MapRoutePath positions={positions} />
      <MapRoutePoints positions={positions} onClick={onPointClick} showSpeedControl />
      {index < positions.length && (
        <MapPositionMarkers
          positions={[positions[index]]}
          onMarkerClick={onMarkerClick}
          titleField="fixTime"
        />
      )}
      <MapCamera positions={positions} />
    </MapScreen>
  );
};

export default ReplayPage;
