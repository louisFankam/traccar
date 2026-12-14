import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button, TextField } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import LoginLayout from './LoginLayout';
import { useLocalization, useTranslation } from '../common/components/LocalizationProvider';
import { messagesActions } from '../store';
import { useCatch } from '../reactHelper';
import AuthHeader from './AuthHeader';
import getContent from '../landing/content';
import PasswordField from '../common/components/PasswordField';
import fetchOrThrow from '../common/util/fetchOrThrow';

const useStyles = makeStyles()((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
  back: {
    alignSelf: 'flex-start',
    marginTop: theme.spacing(1),
  },
}));

const ResetPasswordPage = () => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const t = useTranslation();
  const { language } = useLocalization();
  const text = getContent(language).auth;

  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCatch(async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      if (!token) {
        await fetchOrThrow('api/password/reset', {
          method: 'POST',
          body: new URLSearchParams(`email=${encodeURIComponent(email)}`),
        });
      } else {
        await fetchOrThrow('api/password/update', {
          method: 'POST',
          body: new URLSearchParams(
            `token=${encodeURIComponent(token)}&password=${encodeURIComponent(password)}`,
          ),
        });
      }
      dispatch(
        messagesActions.push({
          message: t(!token ? 'loginResetSuccess' : 'loginUpdateSuccess'),
          severity: 'success',
        }),
      );
      navigate('/login');
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <LoginLayout>
      <div className={classes.container}>
        <AuthHeader
          title={token ? text.newPasswordTitle : text.resetTitle}
          subtitle={token ? text.newPasswordSubtitle : text.resetSubtitle}
        />
        {!token ? (
          <TextField
            size="medium"
            required
            type="email"
            label={t('userEmail')}
            name="email"
            value={email}
            autoComplete="email"
            autoFocus
            onChange={(event) => setEmail(event.target.value)}
          />
        ) : (
          <PasswordField
            size="medium"
            required
            label={t('userPassword')}
            name="password"
            value={password}
            autoComplete="new-password"
            autoFocus
            onChange={(event) => setPassword(event.target.value)}
          />
        )}
        <Button
          variant="contained"
          size="large"
          type="submit"
          onClick={handleSubmit}
          disabled={submitting || (!/(.+)@(.+)\.(.{2,})/.test(email) && !password)}
          fullWidth
        >
          {token ? text.update : text.send}
        </Button>
        <Button className={classes.back} onClick={() => navigate('/login')}>
          {text.back}
        </Button>
      </div>
    </LoginLayout>
  );
};

export default ResetPasswordPage;
