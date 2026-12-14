import { Button } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Brand from '../common/components/Brand';
import { useLocalization } from '../common/components/LocalizationProvider';
import getContent from './content';

const YEAR = new Date().getFullYear();

const useStyles = makeStyles()((theme) => ({
  root: {
    minHeight: '100%',
    overflowY: 'auto',
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.primary,
  },
  container: {
    width: '100%',
    maxWidth: 1160,
    margin: '0 auto',
    padding: theme.spacing(0, 3),
    boxSizing: 'border-box',
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(0, 2),
    },
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    backgroundColor: theme.palette.background.default,
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  headerInner: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(3),
    height: 68,
  },
  nav: {
    display: 'flex',
    gap: theme.spacing(3),
    marginLeft: theme.spacing(3),
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
  navLink: {
    color: theme.palette.text.secondary,
    textDecoration: 'none',
    fontSize: '0.9375rem',
    '&:hover': {
      color: theme.palette.text.primary,
    },
  },
  headerActions: {
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  headerLang: {
    display: 'flex',
    [theme.breakpoints.down('sm')]: {
      display: 'none',
    },
  },
  footerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  lang: {
    minWidth: 0,
    whiteSpace: 'nowrap',
    padding: theme.spacing(0.5, 1),
    color: theme.palette.text.secondary,
  },
  langActive: {
    color: theme.palette.text.primary,
    fontWeight: 600,
  },
  footer: {
    borderTop: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(4, 0),
    color: theme.palette.text.secondary,
    fontSize: '0.875rem',
  },
  footerInner: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
  },
}));

// Shared frame (header and footer) of the public pages.
const PublicLayout = ({ children, home = false }) => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();
  const { language, setLocalLanguage } = useLocalization();
  const registration = useSelector((state) => state.session.server.registration);

  const text = getContent(language);
  const anchor = (id) => (home ? `#${id}` : `/#${id}`);

  const languageToggle = ['fr', 'en'].map((code) => (
    <Button
      key={code}
      size="small"
      className={cx(classes.lang, language === code && classes.langActive)}
      onClick={() => setLocalLanguage(code)}
      aria-pressed={language === code}
    >
      {code.toUpperCase()}
    </Button>
  ));

  return (
    <div className={classes.root}>
      <header className={classes.header}>
        <div className={cx(classes.container, classes.headerInner)}>
          <Brand href="/" />
          <nav className={classes.nav}>
            <a className={classes.navLink} href={anchor('features')}>
              {text.nav.features}
            </a>
            <a className={classes.navLink} href={anchor('how')}>
              {text.nav.how}
            </a>
            <a className={classes.navLink} href="/supported">
              {text.nav.supported}
            </a>
            <a className={classes.navLink} href={anchor('faq')}>
              {text.nav.faq}
            </a>
          </nav>
          <div className={classes.headerActions}>
            <div className={classes.headerLang}>{languageToggle}</div>
            <Button
              variant={registration ? 'text' : 'contained'}
              onClick={() => navigate('/login')}
            >
              {text.login}
            </Button>
            {registration && (
              <Button
                variant="contained"
                onClick={() => navigate('/register')}
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                {text.register}
              </Button>
            )}
          </div>
        </div>
      </header>
      {children}
      <footer className={classes.footer}>
        <div className={cx(classes.container, classes.footerInner)}>
          <Brand markSize={22} />
          <span>{`© ${YEAR} SoamTrack. ${text.footer.rights}`}</span>
          <div className={classes.footerActions}>{languageToggle}</div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
