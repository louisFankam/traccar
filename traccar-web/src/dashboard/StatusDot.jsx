import { makeStyles } from 'tss-react/mui';
import { alpha } from '@mui/material/styles';
import { getStatusColor } from '../common/util/formatter';

const useStyles = makeStyles()((theme) => ({
  dot: {
    display: 'inline-block',
    flexShrink: 0,
    width: 8,
    height: 8,
    borderRadius: '50%',
  },
  success: {
    backgroundColor: theme.palette.success.main,
  },
  error: {
    backgroundColor: theme.palette.error.main,
  },
  neutral: {
    backgroundColor: theme.palette.neutral.main,
  },
  live: {
    boxShadow: `0 0 0 3px ${alpha(theme.palette.success.main, 0.22)}`,
  },
}));

const StatusDot = ({ status, live }) => {
  const { classes, cx } = useStyles();
  return (
    <span
      className={cx(classes.dot, classes[getStatusColor(status)], live && classes.live)}
      aria-hidden="true"
    />
  );
};

export default StatusDot;
