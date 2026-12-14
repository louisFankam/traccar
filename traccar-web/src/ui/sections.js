import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import HexagonOutlinedIcon from '@mui/icons-material/HexagonOutlined';
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import FunctionsIcon from '@mui/icons-material/Functions';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import RouterOutlinedIcon from '@mui/icons-material/RouterOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutlined';
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutlined';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import RouteOutlinedIcon from '@mui/icons-material/RouteOutlined';
import TimelineIcon from '@mui/icons-material/Timeline';
import NotesIcon from '@mui/icons-material/Notes';
import EventRepeatOutlinedIcon from '@mui/icons-material/EventRepeatOutlined';
import BarChartIcon from '@mui/icons-material/BarChart';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { useTranslation } from '../common/components/LocalizationProvider';
import { useAdministrator, useManager, useRestriction } from '../common/util/permissions';
import useFeatures from '../common/util/useFeatures';

// Keep the chosen vehicles/groups when jumping between reports.
const reportLink = (search, path) => {
  const source = new URLSearchParams(search);
  const deviceIds = source.getAll('deviceId');
  const groupIds = source.getAll('groupId');
  if (!deviceIds.length && !groupIds.length) {
    return path;
  }
  const params = new URLSearchParams();
  if (['/reports/chart', '/reports/route', '/replay'].includes(path)) {
    const first = deviceIds.find((id) => id !== 'all');
    if (first != null) {
      params.append('deviceId', first);
    }
  } else {
    deviceIds.forEach((id) => params.append('deviceId', id));
    groupIds.forEach((id) => params.append('groupId', id));
  }
  const query = params.toString();
  return query ? `${path}?${query}` : path;
};

// Returns groups of { key, label, to, Icon, active } for a section.
const useSectionGroups = (section) => {
  const t = useTranslation();
  const { pathname, search } = useLocation();
  const features = useFeatures();
  const admin = useAdministrator();
  const manager = useManager();
  const readonly = useRestriction('readonly');
  const userId = useSelector((state) => state.session.user.id);
  const supportLink = useSelector((state) => state.session.server.attributes.support);
  const billingLink = useSelector((state) => state.session.user.attributes.billingLink);

  const starts = (prefix) => pathname.startsWith(prefix);

  if (section === 'reports') {
    const link = (path) => reportLink(search, path);
    return [
      [
        {
          key: 'combined',
          label: t('reportCombined'),
          to: link('/reports/combined'),
          Icon: StarBorderIcon,
          active: pathname === '/reports/combined',
        },
        {
          key: 'events',
          label: t('reportEvents'),
          to: link('/reports/events'),
          Icon: NotificationsActiveOutlinedIcon,
          active: pathname === '/reports/events',
        },
        {
          key: 'geofences',
          label: t('sharedGeofences'),
          to: link('/reports/geofences'),
          Icon: PlaceOutlinedIcon,
          active: pathname === '/reports/geofences',
        },
        {
          key: 'trips',
          label: t('reportTrips'),
          to: link('/reports/trips'),
          Icon: PlayCircleOutlineIcon,
          active: pathname === '/reports/trips',
        },
        {
          key: 'stops',
          label: t('reportStops'),
          to: link('/reports/stops'),
          Icon: PauseCircleOutlineIcon,
          active: pathname === '/reports/stops',
        },
        {
          key: 'summary',
          label: t('reportSummary'),
          to: link('/reports/summary'),
          Icon: FormatListBulletedIcon,
          active: pathname === '/reports/summary',
        },
        {
          key: 'chart',
          label: t('reportChart'),
          to: link('/reports/chart'),
          Icon: TrendingUpIcon,
          active: pathname === '/reports/chart',
        },
        {
          key: 'replay',
          label: t('reportReplay'),
          to: link('/replay'),
          Icon: RouteOutlinedIcon,
          active: pathname === '/replay',
        },
        {
          key: 'route',
          label: t('reportPositions'),
          to: link('/reports/route'),
          Icon: TimelineIcon,
          active: pathname === '/reports/route',
        },
      ],
      [
        {
          key: 'logs',
          label: t('sharedLogs'),
          to: '/reports/logs',
          Icon: NotesIcon,
          active: pathname === '/reports/logs',
        },
        !readonly && {
          key: 'scheduled',
          label: t('reportScheduled'),
          to: '/reports/scheduled',
          Icon: EventRepeatOutlinedIcon,
          active: pathname === '/reports/scheduled',
        },
        admin && {
          key: 'statistics',
          label: t('statisticsTitle'),
          to: '/reports/statistics',
          Icon: BarChartIcon,
          active: ['/reports/statistics', '/reports/device-statistics'].includes(pathname),
        },
        admin && {
          key: 'audit',
          label: t('reportAudit'),
          to: '/reports/audit',
          Icon: VerifiedUserOutlinedIcon,
          active: pathname === '/reports/audit',
        },
      ],
    ].map((group) => group.filter(Boolean));
  }

  return [
    [
      {
        key: 'preferences',
        label: t('sharedPreferences'),
        to: '/settings/preferences',
        Icon: TuneOutlinedIcon,
        active: pathname === '/settings/preferences',
      },
      !readonly && {
        key: 'notifications',
        label: t('sharedNotifications'),
        to: '/settings/notifications',
        Icon: NotificationsNoneOutlinedIcon,
        active: starts('/settings/notification'),
      },
      !readonly && {
        key: 'account',
        label: t('settingsUser'),
        to: `/settings/user/${userId}`,
        Icon: PersonOutlineOutlinedIcon,
        active: pathname === `/settings/user/${userId}`,
      },
      !readonly && {
        key: 'devices',
        label: t('deviceTitle'),
        to: '/settings/devices',
        Icon: DirectionsCarOutlinedIcon,
        active: starts('/settings/device'),
      },
      !readonly && {
        key: 'geofences',
        label: t('sharedGeofences'),
        to: '/geofences',
        Icon: HexagonOutlinedIcon,
        active: starts('/settings/geofence'),
      },
      !readonly &&
        !features.disableGroups && {
          key: 'groups',
          label: t('settingsGroups'),
          to: '/settings/groups',
          Icon: FolderOpenOutlinedIcon,
          active: starts('/settings/group'),
        },
      !readonly &&
        !features.disableDrivers && {
          key: 'drivers',
          label: t('sharedDrivers'),
          to: '/settings/drivers',
          Icon: BadgeOutlinedIcon,
          active: starts('/settings/driver'),
        },
      !readonly &&
        !features.disableCalendars && {
          key: 'calendars',
          label: t('sharedCalendars'),
          to: '/settings/calendars',
          Icon: EventOutlinedIcon,
          active: starts('/settings/calendar'),
        },
      !readonly &&
        !features.disableComputedAttributes && {
          key: 'attributes',
          label: t('sharedComputedAttributes'),
          to: '/settings/attributes',
          Icon: FunctionsIcon,
          active: starts('/settings/attribute'),
        },
      !readonly &&
        !features.disableMaintenance && {
          key: 'maintenance',
          label: t('sharedMaintenance'),
          to: '/settings/maintenances',
          Icon: BuildOutlinedIcon,
          active: starts('/settings/maintenance'),
        },
      !readonly &&
        !features.disableSavedCommands && {
          key: 'commands',
          label: t('sharedSavedCommands'),
          to: '/settings/commands',
          Icon: SendOutlinedIcon,
          active: starts('/settings/command'),
        },
      !readonly && {
        key: 'points',
        label: t('sharedPoints'),
        to: '/points',
        Icon: PlaceOutlinedIcon,
        active: pathname === '/points' || starts('/settings/point'),
      },
      billingLink && {
        key: 'billing',
        label: t('userBilling'),
        to: billingLink,
        Icon: PaymentOutlinedIcon,
      },
      supportLink && {
        key: 'support',
        label: t('settingsSupport'),
        to: supportLink,
        Icon: HelpOutlineOutlinedIcon,
      },
    ],
    [
      {
        key: 'protocols',
        label: t('settingsProtocols'),
        to: '/settings/protocols',
        Icon: RouterOutlinedIcon,
        active: pathname === '/settings/protocols',
      },
      manager && {
        key: 'announcement',
        label: t('serverAnnouncement'),
        to: '/settings/announcement',
        Icon: CampaignOutlinedIcon,
        active: pathname === '/settings/announcement',
      },
      admin && {
        key: 'server',
        label: t('settingsServer'),
        to: '/settings/server',
        Icon: DnsOutlinedIcon,
        active: pathname === '/settings/server',
      },
      manager && {
        key: 'users',
        label: t('settingsUsers'),
        to: '/settings/users',
        Icon: GroupsOutlinedIcon,
        active: starts('/settings/user') && pathname !== `/settings/user/${userId}`,
      },
    ],
  ].map((group) => group.filter(Boolean));
};

export default useSectionGroups;
