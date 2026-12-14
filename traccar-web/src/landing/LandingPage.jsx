import { Button } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import MyLocationOutlinedIcon from '@mui/icons-material/MyLocationOutlined';
import RouteOutlinedIcon from '@mui/icons-material/RouteOutlined';
import FenceOutlinedIcon from '@mui/icons-material/FenceOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import SettingsInputAntennaOutlinedIcon from '@mui/icons-material/SettingsInputAntennaOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Brand from '../common/components/Brand';
import { useLocalization } from '../common/components/LocalizationProvider';
import FleetPreview from './FleetPreview';
import getContent from './content';

const YEAR = new Date().getFullYear();

const featureIcons = [
  MyLocationOutlinedIcon,
  RouteOutlinedIcon,
  FenceOutlinedIcon,
  BarChartOutlinedIcon,
  GroupsOutlinedIcon,
  SettingsInputAntennaOutlinedIcon,
];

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
  hero: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: theme.spacing(6),
    alignItems: 'center',
    padding: theme.spacing(9, 0, 10),
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: '1fr 1.05fr',
      gap: theme.spacing(8),
    },
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(5, 0, 6),
    },
  },
  h1: {
    margin: 0,
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: 'clamp(2.4rem, 5.2vw, 3.9rem)',
    lineHeight: 1.04,
    letterSpacing: '-0.035em',
    textWrap: 'balance',
  },
  lead: {
    margin: theme.spacing(3, 0, 4),
    maxWidth: 520,
    fontSize: '1.125rem',
    lineHeight: 1.55,
    color: theme.palette.text.secondary,
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1.5),
  },
  note: {
    marginTop: theme.spacing(2.5),
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
  },
  section: {
    padding: theme.spacing(10, 0),
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(7, 0),
    },
  },
  sectionAlt: {
    backgroundColor: theme.palette.background.paper,
    borderTop: `1px solid ${theme.palette.divider}`,
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  h2: {
    margin: 0,
    maxWidth: 640,
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)',
    lineHeight: 1.1,
    letterSpacing: '-0.03em',
    textWrap: 'balance',
  },
  grid3: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: theme.spacing(5, 4),
    marginTop: theme.spacing(6),
    [theme.breakpoints.up('sm')]: {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
  },
  iconTile: {
    display: 'grid',
    placeItems: 'center',
    width: 44,
    height: 44,
    borderRadius: 12,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    marginBottom: theme.spacing(2),
  },
  h3: {
    margin: 0,
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.1875rem',
    fontWeight: 600,
    letterSpacing: '-0.015em',
  },
  body: {
    margin: theme.spacing(1, 0, 0),
    lineHeight: 1.6,
    color: theme.palette.text.secondary,
  },
  step: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),
    paddingTop: theme.spacing(3),
    borderTop: `2px solid ${theme.palette.text.primary}`,
  },
  stepNumber: {
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '0.9375rem',
    fontWeight: 600,
    color: theme.palette.text.secondary,
    fontVariantNumeric: 'tabular-nums',
  },
  band: {
    backgroundColor: theme.palette.alwaysDark.main,
    color: '#EDEBE5',
  },
  bandInner: {
    display: 'grid',
    gap: theme.spacing(3),
    paddingTop: theme.spacing(9),
    paddingBottom: theme.spacing(9),
    [theme.breakpoints.up('md')]: {
      gridTemplateColumns: '1fr 1fr',
      gap: theme.spacing(8),
      alignItems: 'center',
    },
  },
  bandText: {
    margin: 0,
    fontSize: '1.125rem',
    lineHeight: 1.6,
    color: '#B9B7B1',
  },
  faq: {
    maxWidth: 760,
    marginTop: theme.spacing(5),
    borderTop: `1px solid ${theme.palette.divider}`,
  },
  details: {
    borderBottom: `1px solid ${theme.palette.divider}`,
    '& summary': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing(2),
      padding: theme.spacing(2.5, 0),
      cursor: 'pointer',
      listStyle: 'none',
      fontFamily: theme.typography.h1.fontFamily,
      fontSize: '1.0625rem',
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    '& summary::-webkit-details-marker': {
      display: 'none',
    },
    '& summary svg': {
      flexShrink: 0,
      transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
    },
    '&[open] summary svg': {
      transform: 'rotate(45deg)',
    },
    '& p': {
      margin: theme.spacing(0, 0, 2.5),
      maxWidth: 640,
      lineHeight: 1.6,
      color: theme.palette.text.secondary,
    },
  },
  final: {
    padding: theme.spacing(10, 0),
    textAlign: 'left',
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

const LandingPage = () => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();
  const { language, setLocalLanguage } = useLocalization();
  const registration = useSelector((state) => state.session.server.registration);

  const text = getContent(language);

  const register = () => navigate('/register');
  const login = () => navigate('/login');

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

  const primaryAction = registration ? (
    <Button variant="contained" size="large" onClick={register}>
      {text.register}
    </Button>
  ) : null;

  return (
    <div className={classes.root}>
      <header className={classes.header}>
        <div className={cx(classes.container, classes.headerInner)}>
          <Brand href="/" />
          <nav className={classes.nav}>
            <a className={classes.navLink} href="#features">
              {text.nav.features}
            </a>
            <a className={classes.navLink} href="#how">
              {text.nav.how}
            </a>
            <a className={classes.navLink} href="#faq">
              {text.nav.faq}
            </a>
          </nav>
          <div className={classes.headerActions}>
            <div className={classes.headerLang}>{languageToggle}</div>
            <Button variant={registration ? 'text' : 'contained'} onClick={login}>
              {text.login}
            </Button>
            {registration && (
              <Button
                variant="contained"
                onClick={register}
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                {text.register}
              </Button>
            )}
          </div>
        </div>
      </header>

      <main>
        <div className={classes.container}>
          <section className={classes.hero}>
            <div>
              <h1 className={classes.h1}>{text.hero.title}</h1>
              <p className={classes.lead}>{text.hero.text}</p>
              <div className={classes.actions}>
                {primaryAction}
                <Button variant="outlined" color="primary" size="large" onClick={login}>
                  {text.login}
                </Button>
              </div>
              <div className={classes.note}>{text.hero.note}</div>
            </div>
            <FleetPreview text={text.preview} />
          </section>
        </div>

        <section id="features" className={cx(classes.section, classes.sectionAlt)}>
          <div className={classes.container}>
            <h2 className={classes.h2}>{text.features.title}</h2>
            <div className={classes.grid3}>
              {text.features.items.map((item, index) => {
                const Icon = featureIcons[index];
                return (
                  <div key={item.title}>
                    <div className={classes.iconTile}>
                      <Icon fontSize="small" />
                    </div>
                    <h3 className={classes.h3}>{item.title}</h3>
                    <p className={classes.body}>{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how" className={classes.section}>
          <div className={classes.container}>
            <h2 className={classes.h2}>{text.how.title}</h2>
            <div className={classes.grid3}>
              {text.how.items.map((item, index) => (
                <div key={item.title} className={classes.step}>
                  <span className={classes.stepNumber}>{`0${index + 1}`}</span>
                  <h3 className={classes.h3}>{item.title}</h3>
                  <p className={classes.body} style={{ margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={classes.band}>
          <div className={cx(classes.container, classes.bandInner)}>
            <h2 className={classes.h2}>{text.free.title}</h2>
            <p className={classes.bandText}>{text.free.text}</p>
          </div>
        </section>

        <section id="faq" className={classes.section}>
          <div className={classes.container}>
            <h2 className={classes.h2}>{text.faq.title}</h2>
            <div className={classes.faq}>
              {text.faq.items.map((item) => (
                <details key={item.q} className={classes.details}>
                  <summary>
                    {item.q}
                    <AddOutlinedIcon />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={cx(classes.final, classes.sectionAlt)}>
          <div className={classes.container}>
            <h2 className={classes.h2}>{text.cta.title}</h2>
            <p className={classes.body} style={{ marginBottom: 32 }}>
              {text.cta.text}
            </p>
            <div className={classes.actions}>
              {primaryAction}
              <Button variant="outlined" color="primary" size="large" onClick={login}>
                {text.login}
              </Button>
            </div>
          </div>
        </section>
      </main>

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

export default LandingPage;
