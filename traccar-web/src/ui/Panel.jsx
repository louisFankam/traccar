import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles()((theme) => ({
  panel: {
    borderRadius: 18,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    overflow: 'hidden',
  },
  scroll: {
    overflowX: 'auto',
  },
  padded: {
    padding: theme.spacing(2.5),
  },
}));

// Bordered surface. `scroll` lets wide tables scroll sideways inside it.
const Panel = ({ scroll, padded, className, children, ...props }) => {
  const { classes, cx } = useStyles();
  return (
    <div
      className={cx(classes.panel, scroll && classes.scroll, padded && classes.padded, className)}
      {...props}
    >
      {children}
    </div>
  );
};

export default Panel;
