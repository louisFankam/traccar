import { useMediaQuery, Paper } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useTheme, alpha } from '@mui/material/styles';
import LogoImage from './LogoImage';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    height: '100%',
    backgroundColor: theme.palette.background.default,
  },
  sidebar: {
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background:
      theme.palette.mode === 'light'
        ? 'linear-gradient(155deg, #0C1A14 0%, #0C6B4E 100%)'
        : 'linear-gradient(155deg, #07100C 0%, #0F513D 100%)',
    padding: theme.spacing(5, 4),
    width: theme.dimensions.sidebarWidth,
    '&::before': {
      content: '""',
      position: 'absolute',
      width: 560,
      height: 560,
      borderRadius: '50%',
      border: `1px solid ${alpha(theme.palette.accent.main, 0.16)}`,
      top: -220,
      right: -220,
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      width: 380,
      height: 380,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${alpha(theme.palette.accent.main, 0.14)} 0%, transparent 68%)`,
      bottom: -140,
      left: -120,
    },
    [theme.breakpoints.down('lg')]: {
      width: theme.dimensions.sidebarWidthTablet,
      padding: 0,
    },
    [theme.breakpoints.down('sm')]: {
      width: '0px',
    },
  },
  brand: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  paper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    position: 'relative',
    backgroundColor: theme.palette.background.paper,
    boxShadow:
      theme.palette.mode === 'light'
        ? '-2px 0px 24px rgba(12, 26, 20, 0.08)'
        : '-2px 0px 24px rgba(0, 0, 0, 0.4)',
    [theme.breakpoints.up('lg')]: {
      padding: theme.spacing(0, 25, 0, 0),
    },
  },
  form: {
    maxWidth: theme.spacing(52),
    padding: theme.spacing(5),
    width: '100%',
  },
}));

const LoginLayout = ({ children }) => {
  const { classes } = useStyles();
  const theme = useTheme();

  return (
    <main className={classes.root}>
      <div className={classes.sidebar}>
        <div className={classes.brand}>
          {!useMediaQuery(theme.breakpoints.down('lg')) && (
            <LogoImage color={theme.palette.sidebar.contrastText} />
          )}
        </div>
      </div>
      <Paper className={classes.paper}>
        <form className={classes.form}>{children}</form>
      </Paper>
    </main>
  );
};

export default LoginLayout;
