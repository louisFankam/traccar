import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { geofencesActions } from '../store';
import { useCatchCallback } from '../reactHelper';
import fetchOrThrow from '../common/util/fetchOrThrow';
import { useRestriction } from '../common/util/permissions';
import PanelList from '../ui/PanelList';

const GeofencesList = ({ selectedId, onGeofenceSelected, toolbarExtra }) => {
  const dispatch = useDispatch();
  const readonly = useRestriction('readonly');

  const geofences = useSelector((state) => state.geofences.items);
  const items = useMemo(() => Object.values(geofences), [geofences]);

  const refreshGeofences = useCatchCallback(async () => {
    const response = await fetchOrThrow('api/geofences');
    dispatch(geofencesActions.refresh(await response.json()));
  }, [dispatch]);

  return (
    <PanelList
      items={items}
      selectedId={selectedId}
      onSelect={onGeofenceSelected}
      toolbarExtra={toolbarExtra}
      editPath="/settings/geofence"
      endpoint="geofences"
      onReload={refreshGeofences}
      readonly={readonly}
    />
  );
};

export default GeofencesList;
