import { useSelector } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';
import { IconButton, Link, Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from '../common/components/LocalizationProvider';
import PositionValue from '../common/components/PositionValue';
import usePositionAttributes from '../common/attributes/usePositionAttributes';
import { useAttributePreference } from '../common/util/preferences';

const useStyles = makeStyles()((theme) => ({
  card: {
    display: 'flex',
    flexDirection: 'column',
    maxHeight: '100%',
    overflow: 'hidden',
    borderRadius: 20,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    boxShadow: `0 16px 40px rgba(0, 0, 0, ${theme.palette.mode === 'dark' ? 0.45 : 0.12})`,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1.5, 1, 1, 2),
  },
  name: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.0625rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  body: {
    overflowY: 'auto',
    padding: theme.spacing(0, 2, 1.5),
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    padding: theme.spacing(0.75, 0),
    fontSize: '0.8125rem',
    '& + &': {
      borderTop: `1px solid ${theme.palette.divider}`,
    },
  },
  label: {
    color: theme.palette.text.secondary,
    flexShrink: 0,
  },
  value: {
    minWidth: 0,
    textAlign: 'right',
    overflowWrap: 'anywhere',
    fontVariantNumeric: 'tabular-nums',
  },
  footer: {
    padding: theme.spacing(1.25, 2),
    borderTop: `1px solid ${theme.palette.divider}`,
    fontSize: '0.8125rem',
  },
}));

/**
 * Compact read-only card for a position shown on a map (replay, events).
 * Rows follow the user's "positionItems" preference.
 */
const MapCard = ({ deviceId, position, onClose }) => {
  const { classes } = useStyles();
  const t = useTranslation();

  const device = useSelector((state) => state.devices.items[deviceId]);
  const positionAttributes = usePositionAttributes(t);
  const positionItems = useAttributePreference(
    'positionItems',
    'fixTime,address,speed,totalDistance',
  );

  const keys = positionItems
    .split(',')
    .filter(
      (key) => position && (key in position || (position.attributes && key in position.attributes)),
    );

  return (
    <div className={classes.card}>
      <div className={classes.header}>
        <Typography className={classes.name}>{device?.name}</Typography>
        <IconButton size="small" onClick={onClose} aria-label="close">
          <CloseIcon fontSize="small" />
        </IconButton>
      </div>
      {position && (
        <>
          <div className={classes.body}>
            {keys.map((key) => {
              const isProperty = key in position;
              return (
                <div key={key} className={classes.row}>
                  <span className={classes.label}>{positionAttributes[key]?.name || key}</span>
                  <span className={classes.value}>
                    <PositionValue
                      position={position}
                      property={isProperty ? key : null}
                      attribute={isProperty ? null : key}
                    />
                  </span>
                </div>
              );
            })}
          </div>
          <div className={classes.footer}>
            <Link component={RouterLink} to={`/position/${position.id}`}>
              {t('sharedShowDetails')}
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default MapCard;
