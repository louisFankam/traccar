import { makeStyles } from 'tss-react/mui';
import { useNavigate } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import { useLocalization } from '../common/components/LocalizationProvider';
import Brand from '../common/components/Brand';
import FleetPreview from '../landing/FleetPreview';
import getContent from '../landing/content';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    minHeight: '100%',
    backgroundColor: theme.palette.background.default,
  },
  column: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(3, 4),
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(2),
    },
  },
  top: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    minHeight: 44,
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(4, 0),
  },
  form: {
    width: '100%',
    maxWidth: 400,
  },
  panel: {
    position: 'relative',
    flex: '0 0 46%',
    display: 'none',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: theme.spacing(5),
    padding: theme.spacing(6, 6),
    backgroundColor: theme.palette.alwaysDark.main,
    color: '#EDEBE5',
    [theme.breakpoints.up('lg')]: {
      display: 'flex',
    },
  },
  panelTitle: {
    margin: 0,
    maxWidth: 440,
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: '2.5rem',
    lineHeight: 1.08,
    letterSpacing: '-0.03em',
    textWrap: 'balance',
  },
  points: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1, 3),
    margin: theme.spacing(3, 0, 0),
    padding: 0,
    listStyle: 'none',
    color: '#B9B7B1',
  },
  point: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    fontSize: '0.9375rem',
    '& svg': {
      color: theme.palette.accent.main,
      fontSize: 18,
    },
  },
  preview: {
    maxWidth: 560,
  },
}));

const LoginLayout = ({ children, actions }) => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const { language } = useLocalization();
  const text = getContent(language);

  return (
    <main className={classes.root}>
      <div className={classes.column}>
        <div className={classes.top}>
          <Brand
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigate('/');
            }}
          />
          <div className={classes.actions}>{actions}</div>
        </div>
        <div className={classes.main}>
          <form className={classes.form} noValidate>
            {children}
          </form>
        </div>
      </div>
      <aside className={classes.panel} aria-hidden="true">
        <div>
          <h2 className={classes.panelTitle}>{text.auth.panelTitle}</h2>
          <ul className={classes.points}>
            {text.auth.panelPoints.map((point) => (
              <li key={point} className={classes.point}>
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className={classes.preview}>
          <FleetPreview text={text.preview} />
        </div>
      </aside>
    </main>
  );
};

export default LoginLayout;
