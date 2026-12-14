import { useCallback, useReducer, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  Button,
  FormControlLabel,
  Switch,
} from '@mui/material';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { useTheme } from '@mui/material/styles';
import { useAsyncTask, useScrollToLoad, pageSize } from '../reactHelper';
import { useTranslation } from '../common/components/LocalizationProvider';
import TableShimmer from '../common/components/TableShimmer';
import AppPage from '../ui/AppPage';
import AddButton from '../ui/AddButton';
import Panel from '../ui/Panel';
import RowActions from '../ui/RowActions';
import SearchBox from '../ui/SearchBox';
import { formatAddress, formatStatus, formatTime } from '../common/util/formatter';
import { useDeviceReadonly, useManager } from '../common/util/permissions';
import { usePreference } from '../common/util/preferences';
import DeviceUsersValue from './components/DeviceUsersValue';
import usePersistedState from '../common/util/usePersistedState';
import fetchOrThrow from '../common/util/fetchOrThrow';
import AddressValue from '../common/components/AddressValue';
import exportExcel from '../common/util/exportExcel';

const DevicesPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const t = useTranslation();

  const groups = useSelector((state) => state.groups.items);

  const manager = useManager();
  const deviceReadonly = useDeviceReadonly();
  const coordinateFormat = usePreference('coordinateFormat');

  const positions = useSelector((state) => state.session.positions);

  const [reloadKey, reload] = useReducer((k) => k + 1, 0);
  const [items, setItems] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showAll, setShowAll] = usePersistedState('showAllDevices', false);
  const [hasMore, setHasMore] = useState(true);

  const loadItems = useCallback(
    async (offset, signal) => {
      const query = new URLSearchParams({ all: showAll, limit: pageSize, offset });
      if (searchKeyword) {
        query.append('keyword', searchKeyword);
      }
      const response = await fetchOrThrow(`api/devices?${query.toString()}`, { signal });
      const data = await response.json();
      setItems((previous) => (offset ? [...previous, ...data] : data));
      setHasMore(data.length >= pageSize);
    },
    [searchKeyword, showAll],
  );

  const sentinelRef = useScrollToLoad(() => loadItems(items.length));

  useAsyncTask(
    async ({ signal }) => {
      void reloadKey;
      setItems([]);
      await loadItems(0, signal);
    },
    [reloadKey, loadItems],
  );

  const handleExport = async () => {
    const data = items.map((item) => ({
      [t('sharedName')]: item.name,
      [t('deviceIdentifier')]: item.uniqueId,
      [t('groupParent')]: item.groupId ? groups[item.groupId]?.name : null,
      [t('sharedPhone')]: item.phone,
      [t('deviceModel')]: item.model,
      [t('deviceContact')]: item.contact,
      [t('userExpirationTime')]: formatTime(item.expirationTime, 'date'),
      [t('deviceStatus')]: formatStatus(item.status, t),
      [t('deviceLastUpdate')]: formatTime(item.lastUpdate, 'minutes'),
      [t('positionAddress')]: positions[item.id]
        ? formatAddress(positions[item.id], coordinateFormat)
        : '',
    }));
    const sheets = new Map();
    sheets.set(t('deviceTitle'), data);
    await exportExcel(t('deviceTitle'), 'devices.xlsx', sheets, theme);
  };

  const actionConnections = {
    key: 'connections',
    title: t('sharedConnections'),
    icon: <LinkOutlinedIcon fontSize="small" />,
    handler: (deviceId) => navigate(`/settings/device/${deviceId}/connections`),
  };

  const secondary = { display: { xs: 'none', md: 'table-cell' } };
  const tablet = { display: { xs: 'none', lg: 'table-cell' } };

  return (
    <AppPage
      section="settings"
      title={t('deviceTitle')}
      actions={
        <>
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<FileDownloadOutlinedIcon />}
            onClick={handleExport}
            disabled={!items.length}
          >
            {t('reportExport')}
          </Button>
          <AddButton to="/settings/device" />
        </>
      }
    >
      <SearchBox keyword={searchKeyword} setKeyword={setSearchKeyword} />
      <Panel scroll sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('sharedName')}</TableCell>
              <TableCell>{t('deviceIdentifier')}</TableCell>
              <TableCell sx={secondary}>{t('groupParent')}</TableCell>
              <TableCell sx={tablet}>{t('sharedPhone')}</TableCell>
              <TableCell sx={tablet}>{t('deviceModel')}</TableCell>
              <TableCell sx={tablet}>{t('deviceContact')}</TableCell>
              <TableCell sx={secondary}>{t('userExpirationTime')}</TableCell>
              <TableCell sx={tablet}>{t('positionAddress')}</TableCell>
              {manager && <TableCell sx={tablet}>{t('settingsUsers')}</TableCell>}
              <TableCell sx={{ width: '1%' }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.uniqueId}</TableCell>
                <TableCell sx={secondary}>
                  {item.groupId ? groups[item.groupId]?.name : null}
                </TableCell>
                <TableCell sx={tablet}>{item.phone}</TableCell>
                <TableCell sx={tablet}>{item.model}</TableCell>
                <TableCell sx={tablet}>{item.contact}</TableCell>
                <TableCell sx={secondary}>{formatTime(item.expirationTime, 'date')}</TableCell>
                <TableCell sx={tablet}>
                  {positions[item.id] && (
                    <AddressValue
                      latitude={positions[item.id].latitude}
                      longitude={positions[item.id].longitude}
                      originalAddress={positions[item.id]?.address}
                    />
                  )}
                </TableCell>
                {manager && (
                  <TableCell sx={tablet}>
                    <DeviceUsersValue deviceId={item.id} />
                  </TableCell>
                )}
                <TableCell padding="none" sx={{ pr: 1 }}>
                  <RowActions
                    itemId={item.id}
                    editPath="/settings/device"
                    endpoint="devices"
                    onReload={reload}
                    customActions={[actionConnections]}
                    readonly={deviceReadonly}
                  />
                </TableCell>
              </TableRow>
            ))}
            {hasMore && (
              <TableShimmer
                ref={items.length > 0 ? sentinelRef : null}
                columns={manager ? 10 : 9}
                endAction
              />
            )}
          </TableBody>
        </Table>
      </Panel>
      <FormControlLabel
        sx={{ mt: 1, ml: 0 }}
        control={
          <Switch checked={showAll} onChange={(e) => setShowAll(e.target.checked)} size="small" />
        }
        label={t('notificationAlways')}
        disabled={!manager}
      />
    </AppPage>
  );
};

export default DevicesPage;
