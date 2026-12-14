import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Badge,
  Checkbox,
  FormControl,
  FormControlLabel,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Popover,
  Select,
  TextField,
  Tooltip,
} from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import AddIcon from '@mui/icons-material/Add';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useDeviceReadonly } from '../common/util/permissions';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  search: {
    flex: 1,
    '& .MuiOutlinedInput-root': {
      borderRadius: 12,
      backgroundColor: theme.palette.background.paper,
    },
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 12,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
  },
  add: {
    backgroundColor: theme.palette.text.primary,
    color: theme.palette.background.default,
    border: 'none',
    '&:hover': {
      backgroundColor: theme.palette.primary.light,
    },
    '&.Mui-disabled': {
      backgroundColor: theme.palette.background.raised,
    },
  },
  panel: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    width: 280,
  },
}));

const FleetToolbar = ({
  keyword,
  setKeyword,
  filter,
  setFilter,
  filterSort,
  setFilterSort,
  filterMap,
  setFilterMap,
}) => {
  const { classes, cx } = useStyles();
  const navigate = useNavigate();
  const t = useTranslation();

  const deviceReadonly = useDeviceReadonly();
  const groups = useSelector((state) => state.groups.items);
  const geofences = useSelector((state) => state.geofences.items);
  const devices = useSelector((state) => state.devices.items);
  const devicesLoaded = useSelector((state) => state.devices.loaded);

  const [anchorEl, setAnchorEl] = useState(null);

  const filtered = !!filter.groups.length || !!filter.geofences.length || !!filterSort || filterMap;
  const empty = devicesLoaded && Object.keys(devices).length === 0;

  const byName = (a, b) => a.name.localeCompare(b.name);

  return (
    <div className={classes.root}>
      <TextField
        className={classes.search}
        size="small"
        type="search"
        placeholder={t('sharedSearchDevices')}
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        slotProps={{
          htmlInput: { 'aria-label': t('sharedSearchDevices') },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <Tooltip title={t('sharedFilterMap')}>
        <IconButton
          className={classes.button}
          onClick={(event) => setAnchorEl(event.currentTarget)}
        >
          <Badge color="warning" variant="dot" invisible={!filtered}>
            <TuneIcon fontSize="small" />
          </Badge>
        </IconButton>
      </Tooltip>
      <Tooltip
        open={!deviceReadonly && empty}
        title={t('deviceRegisterFirst')}
        arrow
        placement="bottom-end"
      >
        <span>
          <IconButton
            className={cx(classes.button, classes.add)}
            onClick={() => navigate('/settings/device')}
            disabled={deviceReadonly}
            aria-label={t('sharedAdd')}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
      <Popover
        open={!!anchorEl}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <div className={classes.panel}>
          <FormControl size="medium">
            <InputLabel>{t('settingsGroups')}</InputLabel>
            <Select
              label={t('settingsGroups')}
              value={filter.groups}
              onChange={(event) => setFilter({ ...filter, groups: event.target.value })}
              multiple
            >
              {Object.values(groups)
                .sort(byName)
                .map((group) => (
                  <MenuItem key={group.id} value={group.id}>
                    {group.name}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
          <FormControl size="medium">
            <InputLabel>{t('sharedGeofences')}</InputLabel>
            <Select
              label={t('sharedGeofences')}
              value={filter.geofences}
              onChange={(event) => setFilter({ ...filter, geofences: event.target.value })}
              multiple
            >
              {Object.values(geofences)
                .sort(byName)
                .map((geofence) => (
                  <MenuItem key={geofence.id} value={geofence.id}>
                    {geofence.name}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
          <FormControl size="medium">
            <InputLabel>{t('sharedSortBy')}</InputLabel>
            <Select
              label={t('sharedSortBy')}
              value={filterSort}
              onChange={(event) => setFilterSort(event.target.value)}
            >
              <MenuItem value="">{' '}</MenuItem>
              <MenuItem value="name">{t('sharedName')}</MenuItem>
              <MenuItem value="lastUpdate">{t('deviceLastUpdate')}</MenuItem>
            </Select>
          </FormControl>
          <FormControlLabel
            control={
              <Checkbox
                checked={filterMap}
                onChange={(event) => setFilterMap(event.target.checked)}
              />
            }
            label={t('sharedFilterMap')}
          />
        </div>
      </Popover>
    </div>
  );
};

export default FleetToolbar;
