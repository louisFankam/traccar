import { lazy, Suspense, useState, useCallback, useEffect } from 'react';
import { Button } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useDispatch, useSelector } from 'react-redux';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { devicesActions } from '../store';
import usePersistedState from '../common/util/usePersistedState';
import { useTranslation } from '../common/components/LocalizationProvider';
import EventsDrawer from './EventsDrawer';
import useFilter from './useFilter';
import useFeatures from '../common/util/useFeatures';
import FleetStats from '../dashboard/FleetStats';
import FleetToolbar from '../dashboard/FleetToolbar';
import VehicleList from '../dashboard/VehicleList';
import VehicleCard from '../dashboard/VehicleCard';

const MainMap = lazy(() => import('./MainMap'));

const useStyles = makeStyles()((theme) => ({
  root: {
    position: 'relative',
    height: '100%',
    overflow: 'hidden',
  },
  map: {
    position: 'absolute',
    inset: 0,
    [theme.breakpoints.down('md')]: {
      '& .maplibregl-ctrl-top-left, & .maplibregl-ctrl-top-right': {
        top: 120,
      },
    },
  },
  panel: {
    position: 'absolute',
    zIndex: 3,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),
    pointerEvents: 'none',
    '& > *': {
      pointerEvents: 'auto',
    },
    [theme.breakpoints.up('md')]: {
      top: theme.spacing(2),
      bottom: theme.spacing(2),
      left: theme.spacing(2),
      width: theme.dimensions.fleetPanelWidth,
    },
    [theme.breakpoints.down('md')]: {
      top: theme.spacing(1.5),
      left: theme.spacing(1.5),
      right: theme.spacing(1.5),
    },
  },
  floating: {
    borderRadius: 20,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    boxShadow: `0 12px 32px rgba(0, 0, 0, ${theme.palette.mode === 'dark' ? 0.4 : 0.08})`,
  },
  toolbar: {
    padding: theme.spacing(1.5),
  },
  fleet: {
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  fleetToolbar: {
    padding: theme.spacing(1.5),
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  fleetList: {
    flex: 1,
    minHeight: 0,
  },
  stats: {
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
  card: {
    position: 'absolute',
    zIndex: 4,
    [theme.breakpoints.up('md')]: {
      left: `calc(${theme.dimensions.fleetPanelWidth} + ${theme.spacing(4)})`,
      bottom: theme.spacing(2),
      width: 400,
      maxHeight: `calc(100% - ${theme.spacing(4)})`,
      display: 'flex',
    },
    [theme.breakpoints.down('md')]: {
      left: theme.spacing(1.5),
      right: theme.spacing(1.5),
      bottom: theme.spacing(1.5),
      maxHeight: '62%',
      display: 'flex',
    },
    '& > *': {
      width: '100%',
    },
  },
  sheet: {
    position: 'absolute',
    zIndex: 5,
    left: 0,
    right: 0,
    bottom: 0,
    height: '68%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '24px 24px 0 0',
    border: `1px solid ${theme.palette.divider}`,
    borderBottom: 'none',
    backgroundColor: theme.palette.background.paper,
    boxShadow: '0 -12px 32px rgba(0, 0, 0, 0.12)',
    transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
  sheetClosed: {
    transform: 'translateY(100%)',
    visibility: 'hidden',
    transitionProperty: 'transform, visibility',
  },
  handle: {
    width: 40,
    height: 4,
    margin: theme.spacing(1, 'auto', 0.5),
    borderRadius: 2,
    backgroundColor: theme.palette.divider,
  },
  opener: {
    position: 'absolute',
    zIndex: 4,
    left: '50%',
    bottom: theme.spacing(2),
    transform: 'translateX(-50%)',
    borderRadius: 999,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    '&:hover': {
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    },
  },
}));

const MainPage = () => {
  const { classes, cx } = useStyles();
  const dispatch = useDispatch();
  const theme = useTheme();
  const t = useTranslation();

  const features = useFeatures();

  const desktop = useMediaQuery(theme.breakpoints.up('md'));

  const selectedDeviceId = useSelector((state) => state.devices.selectedId);
  const positions = useSelector((state) => state.session.positions);
  const [filteredPositions, setFilteredPositions] = useState([]);
  const selectedPosition = filteredPositions.find(
    (position) => selectedDeviceId && position.deviceId === selectedDeviceId,
  );

  const [filteredDevices, setFilteredDevices] = useState([]);

  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = usePersistedState('deviceFilter', {
    statuses: [],
    groups: [],
    geofences: [],
  });
  const [filterSort, setFilterSort] = usePersistedState('filterSort', '');
  const [filterMap, setFilterMap] = usePersistedState('filterMap', false);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);

  const onEventsClick = useCallback(() => setEventsOpen(true), [setEventsOpen]);

  // On a phone, picking a vehicle closes the list so the map and card are visible.
  useEffect(() => {
    if (selectedDeviceId) {
      setSheetOpen(false);
    }
  }, [selectedDeviceId]);

  useFilter(
    keyword,
    filter,
    filterSort,
    filterMap && !features.disableDeviceList,
    positions,
    setFilteredDevices,
    setFilteredPositions,
  );

  const toolbar = (
    <FleetToolbar
      keyword={keyword}
      setKeyword={setKeyword}
      filter={filter}
      setFilter={setFilter}
      filterSort={filterSort}
      setFilterSort={setFilterSort}
      filterMap={filterMap}
      setFilterMap={setFilterMap}
    />
  );

  return (
    <div className={classes.root}>
      <div className={classes.map}>
        <Suspense fallback={null}>
          <MainMap
            filteredPositions={filteredPositions}
            selectedPosition={selectedPosition}
            onEventsClick={onEventsClick}
          />
        </Suspense>
      </div>

      {!features.disableDeviceList && (
        <div className={classes.panel}>
          <div className={classes.stats}>
            <FleetStats filter={filter} setFilter={setFilter} />
          </div>
          {desktop ? (
            <div className={cx(classes.floating, classes.fleet)}>
              <div className={classes.fleetToolbar}>{toolbar}</div>
              <div className={classes.fleetList}>
                <VehicleList devices={filteredDevices} />
              </div>
            </div>
          ) : (
            <div className={cx(classes.floating, classes.toolbar)}>{toolbar}</div>
          )}
        </div>
      )}

      {!desktop && !features.disableDeviceList && (
        <>
          {!selectedDeviceId && !sheetOpen && (
            <Button
              className={classes.opener}
              variant="contained"
              startIcon={<ExpandLessIcon />}
              onClick={() => setSheetOpen(true)}
            >
              {`${t('deviceTitle')} · ${filteredDevices.length}`}
            </Button>
          )}
          <div className={cx(classes.sheet, !sheetOpen && classes.sheetClosed)}>
            <button
              type="button"
              className={classes.handle}
              style={{ border: 'none', cursor: 'pointer' }}
              onClick={() => setSheetOpen(false)}
              aria-label="close"
            />
            <div style={{ padding: '0 12px 8px' }}>
              <FleetStats filter={filter} setFilter={setFilter} />
            </div>
            <div className={classes.fleetList}>
              <VehicleList devices={filteredDevices} />
            </div>
          </div>
        </>
      )}

      {selectedDeviceId && !features.disableStatusCard && (
        <div className={classes.card}>
          <VehicleCard
            deviceId={selectedDeviceId}
            position={selectedPosition}
            onClose={() => dispatch(devicesActions.selectId(null))}
          />
        </div>
      )}
      <EventsDrawer open={eventsOpen} onClose={() => setEventsOpen(false)} />
    </div>
  );
};

export default MainPage;
