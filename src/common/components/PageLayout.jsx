import { useState } from 'react';
import {
  AppBar,
  Breadcrumbs,
  Divider,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { alpha } from '@mui/material/styles';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from './LocalizationProvider';
import BackIcon from './BackIcon';

const sidebarStyles = (theme) => ({
  backgroundColor: theme.palette.sidebar.main,
  color: theme.palette.sidebar.contrastText,
  backgroundImage:
    theme.palette.mode === 'light'
      ? 'linear-gradient(180deg, rgba(216, 243, 78, 0.05) 0%, rgba(12, 26, 20, 0) 32%)'
      : 'linear-gradient(180deg, rgba(216, 243, 78, 0.06) 0%, rgba(7, 16, 12, 0) 32%)',
  '& .MuiToolbar-root': {
    gap: theme.spacing(1),
  },
  '& .MuiTypography-root': {
    color: theme.palette.sidebar.contrastText,
  },
  '& .MuiIconButton-root': {
    color: theme.palette.sidebar.muted,
    '&:hover': {
      backgroundColor: alpha(theme.palette.sidebar.contrastText, 0.08),
      color: theme.palette.sidebar.contrastText,
    },
  },
  '& .MuiDivider-root': {
    borderColor: alpha(theme.palette.sidebar.contrastText, 0.1),
  },
  '& .MuiListItemButton-root': {
    color: theme.palette.sidebar.contrastText,
    '& .MuiListItemIcon-root': {
      color: theme.palette.sidebar.muted,
    },
    '&:hover': {
      backgroundColor: alpha(theme.palette.sidebar.contrastText, 0.07),
    },
    '&.Mui-selected': {
      backgroundColor: theme.palette.accent.main,
      color: theme.palette.accent.contrastText,
      '& .MuiListItemIcon-root': {
        color: theme.palette.accent.contrastText,
      },
      '&:hover': {
        backgroundColor: theme.palette.accent.main,
      },
    },
  },
  '& .MuiListItemText-primary': {
    fontWeight: 500,
  },
});

const useStyles = makeStyles()((theme, { miniVariant }) => ({
  root: {
    height: '100%',
    display: 'flex',
    backgroundColor: theme.palette.background.default,
    [theme.breakpoints.down('md')]: {
      flexDirection: 'column',
    },
  },
  desktopDrawer: {
    width: miniVariant ? theme.spacing(7) : theme.dimensions.drawerWidthDesktop,
    overflowX: 'hidden',
    borderRight: 0,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    ...sidebarStyles(theme),
    ...(miniVariant && {
      '& .MuiListItemButton-root.MuiListItemButton-root': {
        minHeight: 48,
        justifyContent: 'center',
      },
      '& .MuiListItemButton-root.MuiListItemButton-root .MuiListItemIcon-root': {
        minWidth: 0,
      },
      '& .MuiListItemText-root': {
        display: 'none',
      },
    }),
    '@media print': {
      display: 'none',
    },
  },
  mobileDrawer: {
    width: theme.dimensions.drawerWidthTablet,
    borderRight: 0,
    ...sidebarStyles(theme),
    '@media print': {
      display: 'none',
    },
  },
  mobileToolbar: {
    zIndex: 1,
    boxShadow:
      theme.palette.mode === 'light'
        ? '0 1px 0 rgba(12, 26, 20, 0.04)'
        : '0 1px 0 rgba(0, 0, 0, 0.3)',
    '@media print': {
      display: 'none',
    },
  },
  content: {
    flexGrow: 1,
    alignItems: 'stretch',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    backgroundColor: theme.palette.background.default,
  },
}));

const PageTitle = ({ breadcrumbs }) => {
  const theme = useTheme();
  const t = useTranslation();

  const desktop = useMediaQuery(theme.breakpoints.up('md'));

  if (desktop) {
    return (
      <Typography variant="h6" noWrap>
        {t(breadcrumbs[0])}
      </Typography>
    );
  }
  return (
    <Breadcrumbs>
      {breadcrumbs.slice(0, -1).map((breadcrumb) => (
        <Typography variant="h6" color="inherit" key={breadcrumb}>
          {t(breadcrumb)}
        </Typography>
      ))}
      <Typography variant="h6" color="textPrimary">
        {t(breadcrumbs[breadcrumbs.length - 1])}
      </Typography>
    </Breadcrumbs>
  );
};

const PageLayout = ({ menu, breadcrumbs, children }) => {
  const [miniVariant, setMiniVariant] = useState(false);
  const { classes } = useStyles({ miniVariant });
  const theme = useTheme();
  const navigate = useNavigate();

  const desktop = useMediaQuery(theme.breakpoints.up('md'));

  const [searchParams] = useSearchParams();

  const [openDrawer, setOpenDrawer] = useState(!desktop && searchParams.has('menu'));

  const toggleDrawer = () => setMiniVariant(!miniVariant);

  return (
    <div className={classes.root}>
      {desktop ? (
        <Drawer
          variant="permanent"
          className={classes.desktopDrawer}
          slotProps={{ paper: { className: classes.desktopDrawer } }}
        >
          <Toolbar>
            {!miniVariant && (
              <>
                <IconButton
                  color="inherit"
                  edge="start"
                  sx={{ mr: 2 }}
                  onClick={() => navigate('/')}
                >
                  <BackIcon />
                </IconButton>
                <PageTitle breadcrumbs={breadcrumbs} />
              </>
            )}
            <IconButton
              color="inherit"
              edge="start"
              sx={{ ml: miniVariant ? -2 : 'auto' }}
              onClick={toggleDrawer}
            >
              {miniVariant !== (theme.direction === 'rtl') ? (
                <ChevronRightIcon />
              ) : (
                <ChevronLeftIcon />
              )}
            </IconButton>
          </Toolbar>
          <Divider />
          {menu}
        </Drawer>
      ) : (
        <Drawer
          variant="temporary"
          open={openDrawer}
          onClose={() => setOpenDrawer(false)}
          slotProps={{ paper: { className: classes.mobileDrawer } }}
        >
          {menu}
        </Drawer>
      )}
      {!desktop && (
        <AppBar className={classes.mobileToolbar} position="static" color="inherit">
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              sx={{ mr: 2 }}
              onClick={() => setOpenDrawer(true)}
            >
              <MenuIcon />
            </IconButton>
            <PageTitle breadcrumbs={breadcrumbs} />
          </Toolbar>
        </AppBar>
      )}
      <div className={classes.content}>{children}</div>
    </div>
  );
};

export default PageLayout;
