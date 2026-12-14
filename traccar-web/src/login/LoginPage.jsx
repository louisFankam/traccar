import { useEffect, useRef, useState } from 'react';
import {
  Select,
  MenuItem,
  FormControl,
  Button,
  TextField,
  Link,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import CountryFlag from 'react-country-flag';
import { makeStyles } from 'tss-react/mui';
import VpnLockIcon from '@mui/icons-material/VpnLock';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { sessionActions } from '../store';
import { useLocalization, useTranslation } from '../common/components/LocalizationProvider';
import LoginLayout from './LoginLayout';
import usePersistedState from '../common/util/usePersistedState';
import {
  generateLoginToken,
  handleLoginTokenListeners,
  nativeEnvironment,
  nativePostMessage,
} from '../common/components/NativeInterface';
import AuthHeader from './AuthHeader';
import getContent from '../landing/content';
import { useCatch } from '../reactHelper';
import ServerQrCodeDialog from '../common/components/ServerQrCodeDialog';
import PasswordField from '../common/components/PasswordField';

const useStyles = makeStyles()((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
  footer: {
    marginTop: theme.spacing(1),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.5),
    fontSize: '0.9375rem',
    color: theme.palette.text.secondary,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: theme.spacing(-1),
  },
  link: {
    cursor: 'pointer',
    fontWeight: 600,
    color: theme.palette.text.primary,
  },
  flag: {
    marginRight: theme.spacing(1),
  },
  language: {
    '& .MuiOutlinedInput-notchedOutline': {
      border: 'none',
    },
  },
}));

const LoginPage = () => {
  const { classes, cx } = useStyles();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const t = useTranslation();

  const { languages, language, setLocalLanguage } = useLocalization();
  const text = getContent(language).auth;
  const languageList = Object.entries(languages).map((values) => ({
    code: values[0],
    country: values[1].country,
    name: values[1].name,
  }));

  const [failed, setFailed] = useState(false);

  const [email, setEmail] = usePersistedState('loginEmail', '');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [code, setCode] = useState('');
  const [showServerTooltip, setShowServerTooltip] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const registrationEnabled = useSelector((state) => state.session.server.registration);
  const languageEnabled = useSelector((state) => {
    const attributes = state.session.server.attributes;
    return !attributes.language && !attributes['ui.disableLoginLanguage'];
  });
  const changeEnabled = useSelector((state) => !state.session.server.attributes.disableChange);
  const emailEnabled = useSelector((state) => state.session.server.emailEnabled);
  const openIdEnabled = useSelector((state) => state.session.server.openIdEnabled);
  const openIdForced = useSelector(
    (state) => state.session.server.openIdEnabled && state.session.server.openIdForce,
  );
  const [codeEnabled, setCodeEnabled] = useState(false);

  const [announcementShown, setAnnouncementShown] = useState(false);
  const announcement = useSelector((state) => state.session.server.announcement);

  const handlePasswordLogin = useCatch(async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      setFailed(false);
      const query = `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
      const response = await fetch('api/session', {
        method: 'POST',
        body: new URLSearchParams(code.length ? `${query}&code=${code}` : query),
      });
      if (response.ok) {
        const user = await response.json();
        generateLoginToken();
        dispatch(sessionActions.updateUser(user));
        const target = window.sessionStorage.getItem('postLogin') || '/';
        window.sessionStorage.removeItem('postLogin');
        navigate(target, { replace: true });
      } else if (response.status === 401 && response.headers.get('WWW-Authenticate') === 'TOTP') {
        setCodeEnabled(true);
      } else if (response.status === 401) {
        setFailed(true);
      } else {
        throw Error(await response.text());
      }
    } finally {
      setSubmitting(false);
    }
  });

  const handleTokenLogin = useCatch(async (token) => {
    const response = await fetch(`api/session?token=${encodeURIComponent(token)}`);
    if (response.ok) {
      const user = await response.json();
      dispatch(sessionActions.updateUser(user));
      navigate('/');
    } else if (response.status === 401) {
      nativePostMessage('logout');
    }
  });

  const handleTokenLoginRef = useRef(handleTokenLogin);
  handleTokenLoginRef.current = handleTokenLogin;

  const handleOpenIdLogin = () => {
    document.location = 'api/session/openid/auth';
  };

  useEffect(() => nativePostMessage('authentication'), []);

  useEffect(() => {
    const listener = (token) => handleTokenLoginRef.current(token);
    handleLoginTokenListeners.add(listener);
    return () => handleLoginTokenListeners.delete(listener);
  }, []);

  useEffect(() => {
    if (window.localStorage.getItem('hostname') !== window.location.hostname) {
      window.localStorage.setItem('hostname', window.location.hostname);
      setShowServerTooltip(true);
    }
  }, []);

  const actions = (
    <>
      {nativeEnvironment && changeEnabled && (
        <IconButton onClick={() => navigate('/change-server')}>
          <Tooltip
            title={`${t('settingsServer')}: ${window.location.hostname}`}
            open={showServerTooltip}
            arrow
          >
            <VpnLockIcon />
          </Tooltip>
        </IconButton>
      )}
      {!nativeEnvironment && (
        <IconButton onClick={() => setShowQr(true)} aria-label="QR">
          <QrCode2Icon />
        </IconButton>
      )}
      {languageEnabled && (
        <FormControl size="small">
          <Select
            className={classes.language}
            value={language}
            onChange={(e) => setLocalLanguage(e.target.value)}
          >
            {languageList.map((it) => (
              <MenuItem key={it.code} value={it.code}>
                <span className={classes.flag}>
                  <CountryFlag countryCode={it.country} svg />
                </span>
                {it.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )}
    </>
  );

  return (
    <LoginLayout actions={actions}>
      <div className={classes.container}>
        <AuthHeader title={text.loginTitle} subtitle={text.loginSubtitle} />
        {!!announcement && !announcementShown && (
          <Alert severity="info" onClose={() => setAnnouncementShown(true)}>
            {announcement}
          </Alert>
        )}
        {!openIdForced && (
          <>
            <TextField
              size="medium"
              required
              error={failed}
              label={t('userEmail')}
              name="email"
              type="email"
              value={email}
              autoComplete="email"
              autoFocus={!email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <PasswordField
              size="medium"
              required
              error={failed}
              label={t('userPassword')}
              name="password"
              value={password}
              autoComplete="current-password"
              autoFocus={!!email}
              onChange={(e) => setPassword(e.target.value)}
              helperText={failed ? text.invalid : undefined}
            />
            {codeEnabled && (
              <TextField
                size="medium"
                required
                error={failed}
                label={t('loginTotpCode')}
                name="code"
                value={code}
                type="number"
                onChange={(e) => setCode(e.target.value)}
              />
            )}
            {emailEnabled && (
              <Link
                onClick={() => navigate('/reset-password')}
                className={cx(classes.link, classes.forgot)}
                underline="hover"
                variant="body2"
              >
                {text.forgot}
              </Link>
            )}
            <Button
              onClick={handlePasswordLogin}
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={submitting || !email || !password || (codeEnabled && !code)}
            >
              {t('loginLogin')}
            </Button>
          </>
        )}
        {openIdEnabled && (
          <Button
            onClick={() => handleOpenIdLogin()}
            variant={openIdForced ? 'contained' : 'outlined'}
            size="large"
            fullWidth
            disabled={submitting}
          >
            {t('loginOpenId')}
          </Button>
        )}
        {!openIdForced && registrationEnabled && (
          <div className={classes.footer}>
            <span>
              {text.noAccount}{' '}
              <Link
                onClick={() => navigate('/register')}
                className={classes.link}
                underline="hover"
              >
                {text.createAccount}
              </Link>
            </span>
          </div>
        )}
      </div>
      <ServerQrCodeDialog open={showQr} onClose={() => setShowQr(false)} />
    </LoginLayout>
  );
};

export default LoginPage;
