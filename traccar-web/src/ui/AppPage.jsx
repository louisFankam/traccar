import { IconButton, Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import SectionNav from './SectionNav';

const useStyles = makeStyles()((theme) => ({
  root: {
    height: '100%',
    overflowY: 'auto',
    backgroundColor: theme.palette.background.default,
    '@media print': { overflow: 'visible' },
  },
  frame: {
    display: 'grid',
    gridTemplateColumns: '236px minmax(0, 1fr)',
    gap: theme.spacing(5),
    maxWidth: 1240,
    margin: '0 auto',
    padding: theme.spacing(4, 4, 8),
    [theme.breakpoints.down('md')]: {
      display: 'block',
      padding: 0,
    },
  },
  single: {
    gridTemplateColumns: 'minmax(0, 1fr)',
  },
  side: {
    alignSelf: 'start',
    position: 'sticky',
    top: theme.spacing(4),
    [theme.breakpoints.down('md')]: {
      position: 'static',
    },
    '@media print': { display: 'none' },
  },
  main: {
    minWidth: 0,
    [theme.breakpoints.down('md')]: {
      padding: theme.spacing(2, 2, 10),
    },
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(3),
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.75rem',
    fontWeight: 600,
    letterSpacing: '-0.025em',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    [theme.breakpoints.down('sm')]: { fontSize: '1.375rem' },
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    '@media print': { display: 'none' },
  },
}));

/**
 * Page chrome shared by settings, reports and standalone screens.
 * section: 'settings' | 'reports' | undefined (no side navigation)
 * back: show a back arrow (for edit forms)
 */
const AppPage = ({ section, title, actions, back, width, children }) => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();

  return (
    <div className={classes.root}>
      <div
        className={cx(classes.frame, !section && classes.single)}
        style={width ? { maxWidth: width } : undefined}
      >
        {section && (
          <aside className={classes.side}>
            <SectionNav section={section} />
          </aside>
        )}
        <main className={classes.main}>
          <div className={classes.header}>
            {back && (
              <IconButton edge="start" onClick={() => navigate(-1)} aria-label="back">
                <ArrowBackIcon />
              </IconButton>
            )}
            <Typography component="h1" className={classes.title}>
              {title}
            </Typography>
            {actions && <div className={classes.actions}>{actions}</div>}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppPage;
