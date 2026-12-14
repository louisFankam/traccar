import { useState } from 'react';
import { Badge, ButtonBase } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AccountMenu, { userInitials } from './AccountMenu';
import useNavItems from './useNavItems';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'space-around',
    height: theme.dimensions.bottomBarHeight,
    paddingBottom: 'env(safe-area-inset-bottom)',
    boxSizing: 'content-box',
    backgroundColor: theme.palette.background.paper,
    borderTop: `1px solid ${theme.palette.divider}`,
    zIndex: 4,
    '@media print': {
      display: 'none',
    },
  },
  item: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    color: theme.palette.text.secondary,
  },
  active: {
    color: theme.palette.text.primary,
    '& .pill': {
      backgroundColor: theme.palette.background.raised,
    },
  },
  pill: {
    display: 'grid',
    placeItems: 'center',
    width: 52,
    height: 28,
    borderRadius: 14,
    transition: 'background-color 160ms',
  },
  label: {
    maxWidth: '100%',
    padding: theme.spacing(0, 0.5),
    fontSize: '0.6875rem',
    fontWeight: 500,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: '50%',
    display: 'grid',
    placeItems: 'center',
    backgroundColor: theme.palette.text.primary,
    color: theme.palette.background.default,
    fontSize: '0.6875rem',
    fontWeight: 600,
  },
}));

const BottomBar = () => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();
  const { items, current } = useNavItems();

  const user = useSelector((state) => state.session.user);
  const socket = useSelector((state) => state.session.socket);

  const [anchorEl, setAnchorEl] = useState(null);

  // Four sections fit next to the account button; the others live in the account menu.
  const shown = items.slice(0, 4);
  const extra = items.slice(4);

  return (
    <nav className={classes.root} aria-label="SoamTrack">
      {shown.map(({ key, to, label, Icon }) => (
        <ButtonBase
          key={key}
          className={cx(classes.item, current === key && classes.active)}
          onClick={() => navigate(to)}
          aria-current={current === key ? 'page' : undefined}
        >
          <span className={cx(classes.pill, 'pill')}>
            <Badge
              color="error"
              variant="dot"
              overlap="circular"
              invisible={key !== 'map' || socket !== false}
            >
              <Icon fontSize="small" />
            </Badge>
          </span>
          <span className={classes.label}>{label}</span>
        </ButtonBase>
      ))}
      <ButtonBase
        className={cx(
          classes.item,
          (current === 'account' || extra.some((item) => item.key === current)) && classes.active,
        )}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        <span className={cx(classes.pill, 'pill')}>
          <span className={classes.avatar}>{userInitials(user)}</span>
        </span>
        <span className={classes.label}>{user?.name?.split(' ')[0]}</span>
      </ButtonBase>
      <AccountMenu
        extra={extra}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      />
    </nav>
  );
};

export default BottomBar;
