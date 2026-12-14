import { useDispatch, useSelector } from 'react-redux';
import { makeStyles } from 'tss-react/mui';
import { useTranslation } from '../common/components/LocalizationProvider';
import SelectField from '../common/components/SelectField';
import { devicesActions } from '../store';
import MapPositionMarkers from '../map/MapPositionMarkers';
import { useCatch } from '../reactHelper';
import fetchOrThrow from '../common/util/fetchOrThrow';
import { deviceEquality } from '../common/util/deviceEquality';
import MapScreen from '../ui/MapScreen';

const useStyles = makeStyles()((theme) => ({
  form: {
    padding: theme.spacing(2),
  },
}));

const EmulatorPage = () => {
  const { classes } = useStyles();
  const dispatch = useDispatch();
  const t = useTranslation();

  const devices = useSelector(
    (state) => state.devices.items,
    deviceEquality(['id', 'name', 'uniqueId']),
  );
  const deviceId = useSelector((state) => state.devices.selectedId);
  const positions = useSelector((state) => state.session.positions);

  const handleClick = useCatch(async (latitude, longitude) => {
    if (deviceId) {
      if (window.location.protocol === 'https:') {
        const params = new URLSearchParams();
        params.append('id', devices[deviceId].uniqueId);
        params.append('lat', latitude);
        params.append('lon', longitude);
        await fetchOrThrow(document.baseURI, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        });
      } else {
        const params = new URLSearchParams();
        params.append('id', devices[deviceId].uniqueId);
        params.append('lat', latitude);
        params.append('lon', longitude);
        await fetch(`http://${window.location.hostname}:5055?${params.toString()}`, {
          method: 'POST',
          mode: 'no-cors',
        });
      }
    }
  });

  return (
    <MapScreen
      title={t('sharedEmulator')}
      locate
      fit
      panel={
        <div className={classes.form}>
          <SelectField
            label={t('reportDevice')}
            data={Object.values(devices).sort((a, b) => a.name.localeCompare(b.name))}
            value={deviceId}
            onChange={(e) => dispatch(devicesActions.selectId(e.target.value))}
            fullWidth
          />
        </div>
      }
    >
      <MapPositionMarkers
        positions={Object.values(positions)}
        onMapClick={handleClick}
        showStatus
      />
    </MapScreen>
  );
};

export default EmulatorPage;
