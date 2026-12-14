import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import FenceOutlinedIcon from '@mui/icons-material/FenceOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import { useTranslation, useLocalization } from '../LocalizationProvider';
import { useManager, useRestriction } from '../../util/permissions';

const sectionOf = (pathname, userId) => {
  if (pathname === `/settings/user/${userId}`) return 'account';
  if (pathname === '/' || pathname.startsWith('/position') || pathname.startsWith('/replay')) {
    return 'map';
  }
  if (pathname.startsWith('/reports')) return 'reports';
  if (pathname.startsWith('/geofences') || pathname.startsWith('/settings/geofence')) {
    return 'geofences';
  }
  if (/^\/settings\/(device|group|driver|command|maintenance|calendar)/.test(pathname)) {
    return 'vehicles';
  }
  if (pathname.startsWith('/settings/user')) return 'users';
  if (pathname.startsWith('/settings')) return 'settings';
  return null;
};

export default () => {
  const t = useTranslation();
  const { language } = useLocalization();
  const { pathname } = useLocation();

  const readonly = useRestriction('readonly');
  const disableReports = useRestriction('disableReports');
  const manager = useManager();
  const user = useSelector((state) => state.session.user);
  const devices = useSelector((state) => state.devices.items);
  const selectedId = useSelector((state) => state.devices.selectedId);

  // Reports open on the selected vehicle, or on the only one there is.
  const deviceIds = Object.keys(devices);
  const reportDeviceId = selectedId ?? (deviceIds.length === 1 ? deviceIds[0] : null);

  // Short labels fit under the icons; other languages use the full translations.
  const fr = language === 'fr';
  const short = fr || language === 'en';

  const items = [
    { key: 'map', to: '/', label: t('mapTitle'), Icon: MapOutlinedIcon },
    !readonly && {
      key: 'vehicles',
      to: '/settings/devices',
      label: short ? (fr ? 'Véhicules' : 'Vehicles') : t('deviceTitle'),
      Icon: DirectionsCarOutlinedIcon,
    },
    !readonly && {
      key: 'geofences',
      to: '/geofences',
      label: short ? 'Zones' : t('sharedGeofences'),
      Icon: FenceOutlinedIcon,
    },
    !disableReports && {
      key: 'reports',
      to:
        reportDeviceId != null
          ? `/reports/combined?deviceId=${reportDeviceId}`
          : '/reports/combined',
      label: t('reportTitle'),
      Icon: BarChartOutlinedIcon,
    },
    !readonly &&
      manager && {
        key: 'users',
        to: '/settings/users',
        label: short ? (fr ? 'Équipe' : 'Team') : t('settingsUsers'),
        Icon: GroupsOutlinedIcon,
      },
    !readonly && {
      key: 'settings',
      to: '/settings/preferences',
      label: short ? (fr ? 'Réglages' : 'Settings') : t('settingsTitle'),
      Icon: TuneOutlinedIcon,
    },
  ].filter(Boolean);

  return { items, current: sectionOf(pathname, user?.id) };
};
