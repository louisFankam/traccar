import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  TextField,
} from '@mui/material';
import AppPage from '../ui/AppPage';
import FormSection from '../ui/FormSection';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useCatch } from '../reactHelper';
import fetchOrThrow from '../common/util/fetchOrThrow';
import { messagesActions } from '../store';

const CommandDevicePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const t = useTranslation();

  const { id } = useParams();

  const textEnabled = useSelector((state) => state.session.server.textEnabled);

  const [item, setItem] = useState({ type: 'custom', attributes: {} });

  const handleSend = useCatch(async () => {
    const query = new URLSearchParams({ groupId: id });
    const response = await fetchOrThrow(`api/commands/send?${query.toString()}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    dispatch(
      messagesActions.push({
        message: t(response.status === 202 ? 'commandQueued' : 'commandSent'),
        severity: 'success',
      }),
    );
    navigate(-1);
  });

  return (
    <AppPage section="settings" title={t('deviceCommand')} back>
      <div style={{ maxWidth: 640 }}>
        <FormSection title={t('sharedRequired')}>
          <FormControl fullWidth>
            <InputLabel>{t('sharedType')}</InputLabel>
            <Select label={t('sharedType')} value="custom" disabled>
              <MenuItem value="custom">{t('commandCustom')}</MenuItem>
            </Select>
          </FormControl>
          <TextField
            value={item.attributes.data}
            onChange={(e) =>
              setItem({ ...item, attributes: { ...item.attributes, data: e.target.value } })
            }
            label={t('commandData')}
          />
          {textEnabled && (
            <FormControlLabel
              control={
                <Checkbox
                  checked={item.textChannel}
                  onChange={(event) => setItem({ ...item, textChannel: event.target.checked })}
                />
              }
              label={t('commandSendSms')}
            />
          )}
        </FormSection>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
          <Button type="button" color="inherit" variant="outlined" onClick={() => navigate(-1)}>
            {t('sharedCancel')}
          </Button>
          <Button
            type="button"
            color="primary"
            variant="contained"
            onClick={handleSend}
            disabled={!item.attributes.data}
          >
            {t('commandSend')}
          </Button>
        </div>
      </div>
    </AppPage>
  );
};

export default CommandDevicePage;
