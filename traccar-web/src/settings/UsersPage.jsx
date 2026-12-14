import { useCallback, useReducer, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  Switch,
  FormControlLabel,
} from '@mui/material';
import LoginOutlinedIcon from '@mui/icons-material/LoginOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import { useCatch, useAsyncTask, useScrollToLoad, pageSize } from '../reactHelper';
import { formatBoolean, formatTime } from '../common/util/formatter';
import { useTranslation } from '../common/components/LocalizationProvider';
import TableShimmer from '../common/components/TableShimmer';
import { useManager } from '../common/util/permissions';
import AppPage from '../ui/AppPage';
import AddButton from '../ui/AddButton';
import Panel from '../ui/Panel';
import RowActions from '../ui/RowActions';
import SearchBox from '../ui/SearchBox';
import fetchOrThrow from '../common/util/fetchOrThrow';
import UserDevicesValue from './components/UserDevicesValue';

const UsersPage = () => {
  const navigate = useNavigate();
  const t = useTranslation();

  const manager = useManager();

  const [reloadKey, reload] = useReducer((k) => k + 1, 0);
  const [items, setItems] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [hasMore, setHasMore] = useState(true);
  const [temporary, setTemporary] = useState(false);

  const handleLogin = useCatch(async (userId) => {
    await fetchOrThrow(`api/session/${userId}`);
    window.location.replace(document.baseURI);
  });

  const actionLogin = {
    key: 'login',
    title: t('loginLogin'),
    icon: <LoginOutlinedIcon fontSize="small" />,
    handler: handleLogin,
  };

  const actionConnections = {
    key: 'connections',
    title: t('sharedConnections'),
    icon: <LinkOutlinedIcon fontSize="small" />,
    handler: (userId) => navigate(`/settings/user/${userId}/connections`),
  };

  const loadItems = useCallback(
    async (offset, signal) => {
      const query = new URLSearchParams({ excludeAttributes: true, limit: pageSize, offset });
      if (searchKeyword) {
        query.append('keyword', searchKeyword);
      }
      const response = await fetchOrThrow(`api/users?${query.toString()}`, { signal });
      const data = await response.json();
      setItems((previous) => (offset ? [...previous, ...data] : data));
      setHasMore(data.length >= pageSize);
    },
    [searchKeyword],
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

  const secondary = { display: { xs: 'none', md: 'table-cell' } };

  return (
    <AppPage
      section="settings"
      title={t('settingsUsers')}
      actions={<AddButton to="/settings/user" />}
    >
      <SearchBox keyword={searchKeyword} setKeyword={setSearchKeyword} />
      <Panel scroll sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('sharedName')}</TableCell>
              <TableCell>{t('userEmail')}</TableCell>
              <TableCell sx={secondary}>{t('userAdmin')}</TableCell>
              <TableCell sx={secondary}>{t('sharedDisabled')}</TableCell>
              <TableCell sx={secondary}>{t('userExpirationTime')}</TableCell>
              <TableCell sx={secondary}>{t('deviceTitle')}</TableCell>
              <TableCell sx={{ width: '1%' }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {items
              .filter((u) => temporary || !u.temporary)
              .map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell sx={secondary}>{formatBoolean(item.administrator, t)}</TableCell>
                  <TableCell sx={secondary}>{formatBoolean(item.disabled, t)}</TableCell>
                  <TableCell sx={secondary}>{formatTime(item.expirationTime, 'date')}</TableCell>
                  <TableCell sx={secondary}>
                    <UserDevicesValue userId={item.id} />
                  </TableCell>
                  <TableCell padding="none" sx={{ pr: 1 }}>
                    <RowActions
                      itemId={item.id}
                      editPath="/settings/user"
                      endpoint="users"
                      onReload={reload}
                      customActions={
                        manager ? [actionLogin, actionConnections] : [actionConnections]
                      }
                    />
                  </TableCell>
                </TableRow>
              ))}
            {hasMore && (
              <TableShimmer ref={items.length > 0 ? sentinelRef : null} columns={7} endAction />
            )}
          </TableBody>
        </Table>
      </Panel>
      <FormControlLabel
        sx={{ mt: 1, ml: 0 }}
        control={
          <Switch
            checked={temporary}
            onChange={(e) => setTemporary(e.target.checked)}
            size="small"
          />
        }
        label={t('userTemporary')}
      />
    </AppPage>
  );
};

export default UsersPage;
