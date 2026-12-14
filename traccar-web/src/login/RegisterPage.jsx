import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Button,
  TextField,
  InputAdornment,
  Link,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { Navigate, useNavigate } from 'react-router-dom';
import LoginLayout from './LoginLayout';
import AuthHeader from './AuthHeader';
import getContent from '../landing/content';
import { useLocalization, useTranslation } from '../common/components/LocalizationProvider';
import { useCatch, useAsyncTask } from '../reactHelper';
import { messagesActions, sessionActions } from '../store';
import PasswordField from '../common/components/PasswordField';
import TotpQrCodeButton from '../common/components/TotpQrCodeButton';
import { generateLoginToken } from '../common/components/NativeInterface';
import fetchOrThrow from '../common/util/fetchOrThrow';

const useStyles = makeStyles()((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
  footer: {
    marginTop: theme.spacing(1),
    fontSize: '0.9375rem',
    color: theme.palette.text.secondary,
  },
  link: {
    cursor: 'pointer',
    fontWeight: 600,
    color: theme.palette.text.primary,
  },
}));

const MIN_PASSWORD = 8;

const RegisterPage = () => {
  const { classes } = useStyles();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const t = useTranslation();
  const { language } = useLocalization();
  const text = getContent(language).auth;

  const server = useSelector((state) => state.session.server);
  const totpForce = useSelector((state) => state.session.server.attributes.totpForce);
  const admin = server.newServer;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [fleetSize, setFleetSize] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [totpKey, setTotpKey] = useState(null);

  useAsyncTask(
    async ({ signal }) => {
      if (totpForce) {
        const response = await fetchOrThrow('api/users/totp', { method: 'POST', signal });
        setTotpKey(await response.text());
      }
    },
    [totpForce, setTotpKey],
  );

  const handleSubmit = useCatch(async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const body = { name, email, password, totpKey };
      if (!admin) {
        body.phone = phone;
        body.attributes = { vehicleCount: fleetSize };
      }
      await fetchOrThrow('api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      dispatch(sessionActions.updateServer({ ...server, newServer: false }));
      const login = await fetch('api/session', {
        method: 'POST',
        body: new URLSearchParams({ email, password }),
      });
      if (login.ok) {
        generateLoginToken();
        dispatch(sessionActions.updateUser(await login.json()));
        navigate('/', { replace: true });
      } else {
        dispatch(messagesActions.push({ message: t('loginCreated'), severity: 'success' }));
        navigate('/login');
      }
    } finally {
      setSubmitting(false);
    }
  });

  if (!admin && !server.registration) {
    return <Navigate to="/login" replace />;
  }

  const valid =
    !!name.trim() &&
    /(.+)@(.+)\.(.{2,})/.test(email) &&
    password.length >= MIN_PASSWORD &&
    (admin || (phone.trim().length >= 6 && !!fleetSize));

  const actions = !admin && <Button onClick={() => navigate('/login')}>{t('loginLogin')}</Button>;

  return (
    <LoginLayout actions={actions}>
      <div className={classes.container}>
        <AuthHeader
          title={admin ? text.adminTitle : text.registerTitle}
          subtitle={admin ? text.adminSubtitle : text.registerSubtitle}
        />
        <TextField
          size="medium"
          required
          label={admin ? t('sharedName') : text.company}
          name="name"
          value={name}
          autoComplete={admin ? 'name' : 'organization'}
          autoFocus
          onChange={(event) => setName(event.target.value)}
        />
        {!admin && (
          <>
            <TextField
              size="medium"
              required
              type="tel"
              label={text.phone}
              name="phone"
              value={phone}
              autoComplete="tel"
              onChange={(event) => setPhone(event.target.value)}
            />
            <FormControl required size="medium">
              <InputLabel id="fleet-size-label">{text.fleetSize}</InputLabel>
              <Select
                labelId="fleet-size-label"
                label={text.fleetSize}
                value={fleetSize}
                onChange={(event) => setFleetSize(event.target.value)}
              >
                {text.fleetOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </>
        )}
        <TextField
          size="medium"
          required
          type="email"
          label={t('userEmail')}
          name="email"
          value={email}
          autoComplete="email"
          onChange={(event) => setEmail(event.target.value)}
        />
        <PasswordField
          size="medium"
          required
          label={t('userPassword')}
          name="password"
          value={password}
          autoComplete="new-password"
          helperText={text.passwordHint}
          onChange={(event) => setPassword(event.target.value)}
        />
        {totpForce && (
          <TextField
            size="medium"
            required
            label={t('loginTotpKey')}
            name="totpKey"
            value={totpKey || ''}
            slotProps={{
              input: {
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <TotpQrCodeButton email={email} totpKey={totpKey} />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
        <Button
          variant="contained"
          size="large"
          onClick={handleSubmit}
          type="submit"
          disabled={submitting || !valid}
          fullWidth
        >
          {admin ? text.adminTitle : text.createAccount}
        </Button>
        {!admin && (
          <div className={classes.footer}>
            {text.haveAccount}{' '}
            <Link onClick={() => navigate('/login')} className={classes.link} underline="hover">
              {t('loginLogin')}
            </Link>
          </div>
        )}
      </div>
    </LoginLayout>
  );
};

export default RegisterPage;
