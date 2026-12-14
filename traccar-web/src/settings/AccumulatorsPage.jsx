import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { TextField, Button } from '@mui/material';
import AppPage from '../ui/AppPage';
import FormSection from '../ui/FormSection';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useCatch } from '../reactHelper';
import { useAttributePreference } from '../common/util/preferences';
import { distanceFromMeters, distanceToMeters, distanceUnitString } from '../common/util/converter';
import fetchOrThrow from '../common/util/fetchOrThrow';

const AccumulatorsPage = () => {
  const navigate = useNavigate();
  const t = useTranslation();

  const distanceUnit = useAttributePreference('distanceUnit');

  const { deviceId } = useParams();
  const position = useSelector((state) => state.session.positions[deviceId]);

  const [item, setItem] = useState();

  useEffect(() => {
    if (position && !item) {
      setItem({
        deviceId: parseInt(deviceId, 10),
        hours: position.attributes.hours || 0,
        totalDistance: position.attributes.totalDistance || 0,
      });
    }
  }, [deviceId, position, item]);

  const handleSave = useCatch(async () => {
    await fetchOrThrow(`api/devices/${deviceId}/accumulators`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    navigate(-1);
  });

  return (
    <AppPage section="settings" title={t('sharedDeviceAccumulators')} back>
      {item && (
        <div style={{ maxWidth: 640 }}>
          <FormSection title={t('sharedRequired')}>
            <TextField
              type="number"
              value={item.hours / 3600000}
              onChange={(event) =>
                setItem({ ...item, hours: Number(event.target.value) * 3600000 })
              }
              label={t('positionHours')}
            />
            <TextField
              type="number"
              value={distanceFromMeters(item.totalDistance, distanceUnit)}
              onChange={(event) =>
                setItem({
                  ...item,
                  totalDistance: distanceToMeters(Number(event.target.value), distanceUnit),
                })
              }
              label={`${t('deviceTotalDistance')} (${distanceUnitString(distanceUnit, t)})`}
            />
          </FormSection>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
            <Button type="button" color="inherit" variant="outlined" onClick={() => navigate(-1)}>
              {t('sharedCancel')}
            </Button>
            <Button type="button" color="primary" variant="contained" onClick={handleSave}>
              {t('sharedSave')}
            </Button>
          </div>
        </div>
      )}
    </AppPage>
  );
};

export default AccumulatorsPage;
