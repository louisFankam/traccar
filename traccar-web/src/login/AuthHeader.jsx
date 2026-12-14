import { Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles()((theme) => ({
  root: {
    marginBottom: theme.spacing(4),
  },
  title: {
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: '2rem',
    lineHeight: 1.1,
    letterSpacing: '-0.03em',
  },
  subtitle: {
    marginTop: theme.spacing(1),
    color: theme.palette.text.secondary,
  },
}));

const AuthHeader = ({ title, subtitle }) => {
  const { classes } = useStyles();
  return (
    <div className={classes.root}>
      <Typography component="h1" className={classes.title}>
        {title}
      </Typography>
      {subtitle && <Typography className={classes.subtitle}>{subtitle}</Typography>}
    </div>
  );
};

export default AuthHeader;
