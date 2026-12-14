import { useState } from 'react';
import { IconButton, ListItemIcon, Menu, MenuItem, Tooltip } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useNavigate } from 'react-router-dom';
import RemoveDialog from '../common/components/RemoveDialog';
import { useTranslation } from '../common/components/LocalizationProvider';

/**
 * One "…" menu per row. customActions: [{ key, title, icon, handler(itemId) }]
 */
const RowActions = ({ itemId, editPath, endpoint, onReload, customActions = [], readonly }) => {
  const navigate = useNavigate();
  const t = useTranslation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [removing, setRemoving] = useState(false);

  const close = () => setAnchorEl(null);

  return (
    <>
      <Tooltip title={t('sharedExtra')}>
        <IconButton size="small" onClick={(event) => setAnchorEl(event.currentTarget)}>
          <MoreHorizIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Menu open={!!anchorEl} anchorEl={anchorEl} onClose={close}>
        {customActions.map((action) => (
          <MenuItem
            key={action.key}
            onClick={() => {
              close();
              action.handler(itemId);
            }}
          >
            {action.icon && <ListItemIcon>{action.icon}</ListItemIcon>}
            {action.title}
          </MenuItem>
        ))}
        {!readonly && editPath && (
          <MenuItem
            onClick={() => {
              close();
              navigate(`${editPath}/${itemId}`);
            }}
          >
            <ListItemIcon>
              <EditOutlinedIcon fontSize="small" />
            </ListItemIcon>
            {t('sharedEdit')}
          </MenuItem>
        )}
        {!readonly && (
          <MenuItem
            sx={{ color: 'error.main' }}
            onClick={() => {
              close();
              setRemoving(true);
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}>
              <DeleteOutlineOutlinedIcon fontSize="small" />
            </ListItemIcon>
            {t('sharedRemove')}
          </MenuItem>
        )}
      </Menu>
      <RemoveDialog
        open={removing}
        endpoint={endpoint}
        itemId={itemId}
        onResult={(removed) => {
          setRemoving(false);
          if (removed) {
            onReload();
          }
        }}
      />
    </>
  );
};

export default RowActions;
