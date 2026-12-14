import { useState } from 'react';
import { Badge, ButtonBase, Tooltip } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Brand from '../Brand';
import AccountMenu, { userInitials } from './AccountMenu';
import useNavItems from './useNavItems';
import { useTranslation } from '../LocalizationProvider';

const useStyles = makeStyles()((theme) => ({
  root: {
    width: theme.dimensions.navRailWidth,
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    padding: theme.spacing(2, 0),
    backgroundColor: theme.palette.background.paper,
    borderRight: `1px solid ${theme.palette.divider}`,
    zIndex: 4,
    '@media print': {
      display: 'none',
    },
  },
  brand: {
    display: 'grid',
    placeItems: 'center',
    height: 48,
    marginBottom: theme.spacing(2),
  },
  item: {
    position: 'relative',
    width: 64,
    padding: theme.spacing(1, 0, 0.75),
    borderRadius: 14,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    color: theme.palette.text.secondary,
    transition: 'background-color 160ms, color 160ms',
    '&:hover': {
      backgroundColor: theme.palette.background.raised,
      color: theme.palette.text.primary,
    },
  },
  active: {
    backgroundColor: theme.palette.background.raised,
    color: theme.palette.text.primary,
    '&::before': {
      content: '""',
      position: 'absolute',
      left: -10,
      top: 12,
      bottom: 12,
      width: 3,
      borderRadius: 3,
      backgroundColor: theme.palette.accent.main,
    },
  },
  label: {
    maxWidth: '100%',
    padding: theme.spacing(0, 0.5),
    fontSize: '0.75rem',
    lineHeight: 1.1,
    fontWeight: 500,
    textAlign: 'center',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  spacer: {
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    backgroundColor: theme.palette.text.primary,
    color: theme.palette.background.default,
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: '0.9375rem',
  },
}));

const NavRail = () => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();
  const t = useTranslation();
  const { items, current } = useNavItems();

  const user = useSelector((state) => state.session.user);
  const socket = useSelector((state) => state.session.socket);

  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <nav className={classes.root} aria-label="SoamTrack">
      <div className={classes.brand}>
        <Brand
          href="/"
          onClick={(event) => {
            event.preventDefault();
            navigate('/');
          }}
          markSize={36}
          iconOnly
        />
      </div>
      {items.map(({ key, to, label, Icon }) => (
        <ButtonBase
          key={key}
          className={cx(classes.item, current === key && classes.active)}
          onClick={() => navigate(to)}
          aria-current={current === key ? 'page' : undefined}
        >
          <Badge
            color="error"
            variant="dot"
            overlap="circular"
            invisible={key !== 'map' || socket !== false}
          >
            <Icon fontSize="small" />
          </Badge>
          <span className={classes.label}>{label}</span>
        </ButtonBase>
      ))}
      <div className={classes.spacer} />
      <Tooltip title={t('settingsUser')} placement="right">
        <ButtonBase
          className={classes.avatar}
          onClick={(event) => setAnchorEl(event.currentTarget)}
        >
          {userInitials(user)}
        </ButtonBase>
      </Tooltip>
      <AccountMenu
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      />
    </nav>
  );
};

export default NavRail;
