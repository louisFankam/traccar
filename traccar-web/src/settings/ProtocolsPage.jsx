import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useAsyncTask, useCatch } from '../reactHelper';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useAdministrator } from '../common/util/permissions';
import TableShimmer from '../common/components/TableShimmer';
import fetchOrThrow from '../common/util/fetchOrThrow';
import AppPage from '../ui/AppPage';
import Panel from '../ui/Panel';
import SearchBox from '../ui/SearchBox';

const ProtocolsPage = () => {
  const t = useTranslation();
  const admin = useAdministrator();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const transports = {
    DISABLED: t('sharedDisabled'),
    TCP: 'TCP',
    UDP: 'UDP',
    ALL: t('sharedAll'),
  };

  useAsyncTask(async ({ signal }) => {
    try {
      const response = await fetchOrThrow('api/protocols', { signal });
      setItems(await response.json());
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSave = useCatch(async () => {
    setSaving(true);
    try {
      const response = await fetchOrThrow(`api/protocols/${editing.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const updated = await response.json();
      setItems((previous) => previous.map((item) => (item.id === updated.id ? updated : item)));
      setEditing(null);
    } finally {
      setSaving(false);
    }
  });

  return (
    <AppPage section="settings" title={t('settingsProtocols')}>
      <SearchBox keyword={keyword} setKeyword={setKeyword} />
      <Panel scroll sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('positionProtocol')}</TableCell>
              <TableCell>{t('commandPort')}</TableCell>
              <TableCell>{t('settingsTransport')}</TableCell>
              {admin && <TableCell sx={{ width: '1%' }} />}
            </TableRow>
          </TableHead>
          <TableBody>
            {items
              .filter(
                (item) =>
                  item.protocol.includes(keyword.toLowerCase()) ||
                  String(item.port).includes(keyword),
              )
              .map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.protocol}</TableCell>
                  <TableCell>{item.port}</TableCell>
                  <TableCell>{transports[item.transport]}</TableCell>
                  {admin && (
                    <TableCell padding="none" sx={{ pr: 1 }}>
                      <Tooltip title={t('sharedEdit')}>
                        <IconButton
                          size="small"
                          aria-label={t('sharedEdit')}
                          onClick={() => setEditing(item)}
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            {loading && <TableShimmer columns={admin ? 4 : 3} endAction={admin} />}
          </TableBody>
        </Table>
      </Panel>
      {admin && editing && (
        <Dialog open onClose={() => !saving && setEditing(null)} fullWidth maxWidth="xs">
          <DialogTitle>{editing.protocol}</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 3 }}>
            <TextField
              margin="dense"
              label={t('commandPort')}
              type="number"
              value={editing.port}
              onChange={(event) => setEditing({ ...editing, port: Number(event.target.value) })}
            />
            <TextField
              select
              label={t('settingsTransport')}
              value={editing.transport}
              onChange={(event) => setEditing({ ...editing, transport: event.target.value })}
            >
              {Object.entries(transports).map(([value, label]) => (
                <MenuItem key={value} value={value}>
                  {label}
                </MenuItem>
              ))}
            </TextField>
          </DialogContent>
          <DialogActions>
            <Button disabled={saving} onClick={() => setEditing(null)}>
              {t('sharedCancel')}
            </Button>
            <Button loading={saving} onClick={handleSave}>
              {t('sharedSave')}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </AppPage>
  );
};

export default ProtocolsPage;
