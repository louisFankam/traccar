import { useCallback, useReducer, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Table, TableRow, TableCell, TableHead, TableBody } from '@mui/material';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import { useAsyncTask, useScrollToLoad, pageSize } from '../reactHelper';
import { useTranslation } from '../common/components/LocalizationProvider';
import TableShimmer from '../common/components/TableShimmer';
import { useRestriction } from '../common/util/permissions';
import fetchOrThrow from '../common/util/fetchOrThrow';
import AppPage from '../ui/AppPage';
import AddButton from '../ui/AddButton';
import Panel from '../ui/Panel';
import RowActions from '../ui/RowActions';
import SearchBox from '../ui/SearchBox';

const GroupsPage = () => {
  const navigate = useNavigate();
  const t = useTranslation();

  const limitCommands = useRestriction('limitCommands');
  const shareDisabled = useSelector((state) => state.session.server.attributes.disableShare);
  const user = useSelector((state) => state.session.user);

  const [reloadKey, reload] = useReducer((k) => k + 1, 0);
  const [items, setItems] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [hasMore, setHasMore] = useState(true);

  const loadItems = useCallback(
    async (offset, signal) => {
      const query = new URLSearchParams({ limit: pageSize, offset });
      if (searchKeyword) {
        query.append('keyword', searchKeyword);
      }
      const response = await fetchOrThrow(`api/groups?${query.toString()}`, { signal });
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

  const customActions = [
    {
      key: 'connections',
      title: t('sharedConnections'),
      icon: <LinkOutlinedIcon fontSize="small" />,
      handler: (id) => navigate(`/settings/group/${id}/connections`),
    },
    ...(!limitCommands
      ? [
          {
            key: 'command',
            title: t('deviceCommand'),
            icon: <SendOutlinedIcon fontSize="small" />,
            handler: (id) => navigate(`/settings/group/${id}/command`),
          },
        ]
      : []),
    ...(!shareDisabled && !user.temporary
      ? [
          {
            key: 'share',
            title: t('sharedShare'),
            icon: <ShareOutlinedIcon fontSize="small" />,
            handler: (id) => navigate(`/settings/group/${id}/share`),
          },
        ]
      : []),
  ];

  return (
    <AppPage
      section="settings"
      title={t('settingsGroups')}
      actions={<AddButton to="/settings/group" />}
    >
      <SearchBox keyword={searchKeyword} setKeyword={setSearchKeyword} />
      <Panel scroll sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('sharedName')}</TableCell>
              <TableCell sx={{ width: '1%' }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell padding="none" sx={{ pr: 1 }}>
                  <RowActions
                    itemId={item.id}
                    editPath="/settings/group"
                    endpoint="groups"
                    onReload={reload}
                    customActions={customActions}
                  />
                </TableCell>
              </TableRow>
            ))}
            {hasMore && (
              <TableShimmer ref={items.length > 0 ? sentinelRef : null} columns={2} endAction />
            )}
          </TableBody>
        </Table>
      </Panel>
    </AppPage>
  );
};

export default GroupsPage;
