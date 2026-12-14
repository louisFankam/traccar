import { useState } from 'react';
import { ButtonBase, Collapse, Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const useStyles = makeStyles()((theme) => ({
  section: {
    marginBottom: theme.spacing(2),
    borderRadius: 18,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
  },
  head: {
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2, 2.5),
    textAlign: 'left',
    borderRadius: 18,
  },
  title: {
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: '1.0625rem',
    letterSpacing: '-0.01em',
  },
  chevron: {
    transition: 'transform 200ms',
    color: theme.palette.text.secondary,
  },
  open: { transform: 'rotate(180deg)' },
  body: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(0.5, 2.5, 2.5),
  },
}));

// Card with a title and form fields. Set `collapsible` for optional groups.
const FormSection = ({ title, collapsible, defaultOpen = true, children }) => {
  const { classes, cx } = useStyles();
  const [open, setOpen] = useState(!collapsible || defaultOpen);

  return (
    <section className={classes.section}>
      {collapsible ? (
        <ButtonBase className={classes.head} onClick={() => setOpen(!open)} aria-expanded={open}>
          <Typography className={classes.title}>{title}</Typography>
          <ExpandMoreIcon className={cx(classes.chevron, open && classes.open)} />
        </ButtonBase>
      ) : (
        <div className={classes.head} style={{ paddingBottom: 8 }}>
          <Typography className={classes.title}>{title}</Typography>
        </div>
      )}
      <Collapse in={open} unmountOnExit>
        <div className={classes.body}>{children}</div>
      </Collapse>
    </section>
  );
};

export default FormSection;
