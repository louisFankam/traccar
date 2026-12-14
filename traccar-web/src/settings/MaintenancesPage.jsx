import { useCallback, useReducer, useState } from 'react';
import dayjs from 'dayjs';
import { Table, TableRow, TableCell, TableHead, TableBody } from '@mui/material';
import AppPage from '../ui/AppPage';
import AddButton from '../ui/AddButton';
import Panel from '../ui/Panel';
import RowActions from '../ui/RowActions';
import SearchBox from '../ui/SearchBox';
import { useAsyncTask, useScrollToLoad, pageSize } from '../reactHelper';
import usePositionAttributes from '../common/attributes/usePositionAttributes';
import useAttributeUnits from '../common/util/useAttributeUnits';
import { formatAttributeNumber, attributeUnitString } from '../common/util/attributeUnits';
import { useTranslation } from '../common/components/LocalizationProvider';
import TableShimmer from '../common/components/TableShimmer';
import fetchOrThrow from '../common/util/fetchOrThrow';

const MaintenacesPage = () => {
  const t = useTranslation();

  const positionAttributes = usePositionAttributes(t);

  const [reloadKey, reload] = useReducer((k) => k + 1, 0);
  const [items, setItems] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [hasMore, setHasMore] = useState(true);
  const units = useAttributeUnits();

  const loadItems = useCallback(
    async (offset, signal) => {
      const query = new URLSearchParams({ limit: pageSize, offset });
      if (searchKeyword) {
        query.append('keyword', searchKeyword);
      }
      const response = await fetchOrThrow(`api/maintenance?${query.toString()}`, { signal });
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

  const convertAttribute = (key, start, value) => {
    const attribute = positionAttributes[key];
    if (key.endsWith('Time')) {
      if (start) {
        return dayjs(value).locale('en').format('YYYY-MM-DD');
      }
      return `${value / 86400000} ${t('sharedDays')}`;
    }
    const formatted = formatAttributeNumber(value, attribute?.dataType, units);
    const unit = attributeUnitString(attribute?.dataType, units, t);
    return unit ? `${formatted} ${unit}` : formatted;
  };

  return (
    <AppPage
      section="settings"
      title={t('sharedMaintenance')}
      actions={<AddButton to="/settings/maintenance" />}
    >
      <SearchBox keyword={searchKeyword} setKeyword={setSearchKeyword} />
      <Panel scroll sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('sharedName')}</TableCell>
              <TableCell>{t('sharedType')}</TableCell>
              <TableCell>{t('maintenanceStart')}</TableCell>
              <TableCell>{t('maintenancePeriod')}</TableCell>
              <TableCell sx={{ width: '1%' }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{convertAttribute(item.type, true, item.start)}</TableCell>
                <TableCell>{convertAttribute(item.type, false, item.period)}</TableCell>
                <TableCell padding="none" sx={{ pr: 1 }}>
                  <RowActions
                    itemId={item.id}
                    editPath="/settings/maintenance"
                    endpoint="maintenance"
                    onReload={reload}
                  />
                </TableCell>
              </TableRow>
            ))}
            {hasMore && (
              <TableShimmer ref={items.length > 0 ? sentinelRef : null} columns={5} endAction />
            )}
          </TableBody>
        </Table>
      </Panel>
    </AppPage>
  );
};

export default MaintenacesPage;
