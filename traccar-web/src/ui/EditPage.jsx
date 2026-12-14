import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Skeleton } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { useCatch, useAsyncTask } from '../reactHelper';
import { useTranslation } from '../common/components/LocalizationProvider';
import fetchOrThrow from '../common/util/fetchOrThrow';
import AppPage from './AppPage';

const useStyles = makeStyles()((theme) => ({
  form: {
    maxWidth: 640,
  },
  footer: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: theme.spacing(1.5),
    marginTop: theme.spacing(1),
  },
}));

/**
 * Create/edit form for a REST collection. Loads api/<endpoint>/<id> when an id
 * is in the URL, saves with POST or PUT and goes back.
 * section: which side navigation to show ('settings' by default).
 */
const EditPage = ({
  children,
  endpoint,
  item,
  setItem,
  defaultItem,
  validate,
  onItemSaved,
  title,
  section = 'settings',
}) => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const t = useTranslation();
  const { id } = useParams();
  const [saving, setSaving] = useState(false);

  useAsyncTask(
    async ({ signal }) => {
      if (!item) {
        if (id) {
          const response = await fetchOrThrow(`api/${endpoint}/${id}`, { signal });
          setItem(await response.json());
        } else {
          setItem(defaultItem || {});
        }
      }
    },
    [id, item, defaultItem, endpoint, setItem],
  );

  const handleSave = useCatch(async () => {
    setSaving(true);
    try {
      const response = await fetchOrThrow(id ? `api/${endpoint}/${id}` : `api/${endpoint}`, {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      });
      if (onItemSaved) {
        onItemSaved(await response.json());
      }
      navigate(-1);
    } finally {
      setSaving(false);
    }
  });

  return (
    <AppPage section={section} title={title} back>
      <div className={classes.form}>
        {item ? (
          children
        ) : (
          <>
            <Skeleton variant="rounded" height={56} sx={{ mb: 2 }} />
            <Skeleton variant="rounded" height={56} sx={{ mb: 2 }} />
            <Skeleton variant="rounded" height={56} />
          </>
        )}
        <div className={classes.footer}>
          <Button variant="outlined" color="inherit" onClick={() => navigate(-1)} disabled={!item}>
            {t('sharedCancel')}
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saving || !item || !validate()}
          >
            {t('sharedSave')}
          </Button>
        </div>
      </div>
    </AppPage>
  );
};

export default EditPage;
