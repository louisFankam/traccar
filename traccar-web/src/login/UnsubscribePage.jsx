import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, List, ListItem, ListItemText, Skeleton } from '@mui/material';
import LoginLayout from './LoginLayout';
import AuthHeader from './AuthHeader';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useAsyncTask, useCatch } from '../reactHelper';
import { prefixString } from '../common/util/stringUtils';
import fetchOrThrow from '../common/util/fetchOrThrow';

const UnsubscribePage = () => {
  const t = useTranslation();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const query = new URLSearchParams({ token }).toString();
  const [items, setItems] = useState(null);

  useAsyncTask(
    async ({ signal }) => {
      const response = await fetchOrThrow(`api/unsubscribe?${query}`, { signal });
      setItems(await response.json());
    },
    [query],
  );

  const handleRemove = useCatch(async (id) => {
    await fetchOrThrow(`api/unsubscribe/${id}?${query}`, { method: 'DELETE' });
    setItems((previous) => previous.filter((item) => item.id !== id));
  });

  return (
    <LoginLayout>
      <AuthHeader title={t('sharedNotifications')} />
      <List disablePadding>
        {items === null
          ? Array.from({ length: 3 }, (_, i) => (
              <ListItem key={i} divider>
                <ListItemText primary={<Skeleton />} />
              </ListItem>
            ))
          : items.map((item) => (
              <ListItem
                key={item.id}
                divider
                secondaryAction={
                  <Button color="error" onClick={() => handleRemove(item.id)}>
                    {t('sharedRemove')}
                  </Button>
                }
              >
                <ListItemText primary={item.description || t(prefixString('event', item.type))} />
              </ListItem>
            ))}
      </List>
    </LoginLayout>
  );
};

export default UnsubscribePage;
