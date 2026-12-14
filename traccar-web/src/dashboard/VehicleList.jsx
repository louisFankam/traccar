import { useEffect, useReducer } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyles } from 'tss-react/mui';
import { List } from 'react-window';
import { devicesActions } from '../store';
import { useAsyncTask } from '../reactHelper';
import { useTranslation } from '../common/components/LocalizationProvider';
import fetchOrThrow from '../common/util/fetchOrThrow';
import VehicleRow from './VehicleRow';

const useStyles = makeStyles()((theme) => ({
  list: {
    height: '100%',
    direction: theme.direction,
  },
  empty: {
    padding: theme.spacing(4, 3),
    textAlign: 'center',
    color: theme.palette.text.secondary,
    lineHeight: 1.5,
  },
}));

const VehicleList = ({ devices }) => {
  const { classes } = useStyles();
  const dispatch = useDispatch();
  const t = useTranslation();

  const loaded = useSelector((state) => state.devices.loaded);

  const [, forceUpdate] = useReducer((x) => x + 1, 0);

  // Refresh the relative "last seen" times once a minute.
  useEffect(() => {
    const interval = setInterval(forceUpdate, 60000);
    return () => clearInterval(interval);
  }, []);

  useAsyncTask(
    async ({ signal }) => {
      const response = await fetchOrThrow('api/devices', { signal });
      dispatch(devicesActions.refresh(await response.json()));
    },
    [dispatch],
  );

  if (loaded && devices.length === 0) {
    return <div className={classes.empty}>{t('sharedNoData')}</div>;
  }

  return (
    <List
      className={classes.list}
      rowComponent={VehicleRow}
      rowCount={devices.length}
      rowHeight={68}
      rowProps={{ devices }}
      overscanCount={5}
    />
  );
};

export default VehicleList;
