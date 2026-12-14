import { useRestriction } from '../common/util/permissions';
import PanelList from '../ui/PanelList';

const PointsList = ({ items, selectedId, onPointSelected, onReload, toolbarExtra }) => {
  const readonly = useRestriction('readonly');

  return (
    <PanelList
      items={items}
      selectedId={selectedId}
      onSelect={onPointSelected}
      toolbarExtra={toolbarExtra}
      editPath="/settings/point"
      endpoint="points"
      onReload={onReload}
      readonly={readonly}
    />
  );
};

export default PointsList;
