import { Menu, MenuItem, Divider, ListItemIcon, Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../LocalizationProvider';
import { useRestriction } from '../../util/permissions';
import useLogout from '../../util/useLogout';

const useStyles = makeStyles()((theme) => ({
  header: {
    padding: theme.spacing(1, 2, 1.5),
    maxWidth: 260,
  },
  name: {
    fontWeight: 600,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  email: {
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
}));

export const userInitials = (user) => {
  const source = (user?.name || user?.email || '?').trim();
  const words = source.split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words[0][0] + words[1][0] : source.slice(0, 2);
  return letters.toUpperCase();
};

const AccountMenu = ({ anchorEl, onClose, anchorOrigin, transformOrigin, extra = [] }) => {
  const { classes } = useStyles();
  const t = useTranslation();
  const navigate = useNavigate();
  const logout = useLogout();

  const user = useSelector((state) => state.session.user);
  const readonly = useRestriction('readonly');

  return (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={onClose}
      anchorOrigin={anchorOrigin}
      transformOrigin={transformOrigin}
    >
      <div className={classes.header}>
        <Typography noWrap className={classes.name}>
          {user?.name}
        </Typography>
        <Typography noWrap className={classes.email}>
          {user?.email}
        </Typography>
      </div>
      <Divider />
      {extra.map(({ key, to, label, Icon }) => (
        <MenuItem
          key={key}
          onClick={() => {
            onClose();
            navigate(to);
          }}
        >
          <ListItemIcon>
            <Icon fontSize="small" />
          </ListItemIcon>
          {label}
        </MenuItem>
      ))}
      {extra.length > 0 && <Divider />}
      {!readonly && (
        <MenuItem
          onClick={() => {
            onClose();
            navigate(`/settings/user/${user.id}`);
          }}
        >
          {t('settingsUser')}
        </MenuItem>
      )}
      <MenuItem
        onClick={() => {
          onClose();
          logout();
        }}
      >
        <Typography color="error">{t('loginLogout')}</Typography>
      </MenuItem>
    </Menu>
  );
};

export default AccountMenu;
