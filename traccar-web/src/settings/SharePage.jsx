import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import { Box, TextField, Button } from '@mui/material';
import { useTranslation } from '../common/components/LocalizationProvider';
import AppPage from '../ui/AppPage';
import FormSection from '../ui/FormSection';
import RemoveDialog from '../common/components/RemoveDialog';
import QrCodeDialog from '../common/components/QrCodeDialog';
import { useAsyncTask, useCatchCallback } from '../reactHelper';
import fetchOrThrow from '../common/util/fetchOrThrow';

const SharePage = () => {
  const navigate = useNavigate();
  const t = useTranslation();

  const { type, id } = useParams();

  const item = useSelector((state) =>
    type === 'group' ? state.groups.items[id] : state.devices.items[id],
  );

  const [expiration, setExpiration] = useState(() =>
    dayjs().add(1, 'week').locale('en').format('YYYY-MM-DDTHH:mm'),
  );
  const [share, setShare] = useState(null);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const link = share ? `${document.baseURI}?token=${share.token}` : '';

  useAsyncTask(
    async ({ signal }) => {
      const response = await fetch(`api/share/${type}?${type}Id=${id}`, { signal });
      if (response.ok) {
        setShare(await response.json());
      } else if (response.status !== 404) {
        throw new Error(await response.text());
      }
      setLoading(false);
    },
    [id, type],
  );

  const handleShare = useCatchCallback(async () => {
    const expirationTime = dayjs(expiration).toISOString();
    const response = await fetchOrThrow(`api/share/${type}`, {
      method: 'POST',
      body: new URLSearchParams(`${type}Id=${id}&expiration=${expirationTime}`),
    });
    setShare(await response.json());
  }, [id, expiration, type]);

  return (
    <AppPage section="settings" title={t('sharedShare')} back>
      <Box sx={{ maxWidth: 640 }}>
        <FormSection title={t('sharedRequired')}>
          <TextField
            value={item?.name || ''}
            label={t(type === 'group' ? 'groupDialog' : 'sharedDevice')}
            disabled
          />
          <TextField
            label={t('userExpirationTime')}
            type="datetime-local"
            value={
              share ? dayjs(share.expiration).locale('en').format('YYYY-MM-DDTHH:mm') : expiration
            }
            onChange={(e) => setExpiration(e.target.value)}
            disabled={loading || !!share}
          />
          {share ? (
            <Button variant="outlined" color="error" onClick={() => setRemoving(true)}>
              {t('sharedRemove')}
            </Button>
          ) : (
            <Button variant="outlined" color="primary" onClick={handleShare} disabled={loading}>
              {t('reportShow')}
            </Button>
          )}
          <TextField
            value={link}
            label={t('sharedLink')}
            slotProps={{ input: { readOnly: true } }}
          />
          <Button
            variant="outlined"
            color="primary"
            onClick={() => setShowQr(true)}
            disabled={!link}
          >
            {t('sharedQrCode')}
          </Button>
        </FormSection>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 1 }}>
          <Button type="button" variant="outlined" color="inherit" onClick={() => navigate(-1)}>
            {t('sharedCancel')}
          </Button>
          <Button
            type="button"
            color="primary"
            variant="contained"
            onClick={() => navigator.clipboard?.writeText(link)}
            disabled={!link}
          >
            {t('sharedCopy')}
          </Button>
        </Box>
        {link && <QrCodeDialog open={showQr} onClose={() => setShowQr(false)} value={link} />}
        <RemoveDialog
          open={removing}
          endpoint={`share/${type}`}
          itemId={id}
          onResult={(removed) => {
            if (removed) setShare(null);
            setRemoving(false);
          }}
        />
      </Box>
    </AppPage>
  );
};

export default SharePage;
