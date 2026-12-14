import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ButtonBase } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import useSectionGroups from './sections';

const useStyles = makeStyles()((theme) => ({
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    [theme.breakpoints.down('md')]: {
      flexDirection: 'row',
      gap: theme.spacing(1),
      overflowX: 'auto',
      padding: theme.spacing(1.5, 2),
      borderBottom: `1px solid ${theme.palette.divider}`,
      scrollbarWidth: 'none',
    },
  },
  group: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    [theme.breakpoints.down('md')]: {
      flexDirection: 'row',
      gap: theme.spacing(1),
    },
    '& + &': {
      paddingTop: theme.spacing(2),
      borderTop: `1px solid ${theme.palette.divider}`,
      [theme.breakpoints.down('md')]: {
        paddingTop: 0,
        borderTop: 'none',
        paddingLeft: theme.spacing(1),
        borderLeft: `1px solid ${theme.palette.divider}`,
      },
    },
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    justifyContent: 'flex-start',
    padding: theme.spacing(1, 1.5),
    borderRadius: 10,
    fontSize: '0.9375rem',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    color: theme.palette.text.secondary,
    '& svg': { fontSize: 20 },
    '&:hover': {
      backgroundColor: theme.palette.background.raised,
      color: theme.palette.text.primary,
    },
    [theme.breakpoints.down('md')]: {
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: 999,
      padding: theme.spacing(0.75, 1.5),
      fontSize: '0.875rem',
      '& svg': { display: 'none' },
    },
  },
  active: {
    backgroundColor: theme.palette.background.raised,
    color: theme.palette.text.primary,
    '& svg': { color: theme.palette.accent.main },
    [theme.breakpoints.down('md')]: {
      backgroundColor: theme.palette.text.primary,
      borderColor: theme.palette.text.primary,
      color: theme.palette.background.default,
    },
  },
}));

const SectionNav = ({ section }) => {
  const { classes, cx } = useStyles();
  const groups = useSectionGroups(section);
  const navRef = useRef(null);

  // On phones the pills scroll sideways: bring the current section into view.
  useEffect(() => {
    const current = navRef.current?.querySelector('[aria-current="page"]');
    if (current && navRef.current.scrollWidth > navRef.current.clientWidth) {
      navRef.current.scrollLeft =
        current.offsetLeft - navRef.current.clientWidth / 2 + current.clientWidth / 2;
    }
  }, [groups]);

  return (
    <nav className={classes.nav} ref={navRef}>
      {groups.map((group, index) => (
        <div key={index} className={classes.group}>
          {group.map(({ key, label, to, Icon, active }) => {
            const external = /^https?:/.test(to);
            return (
              <ButtonBase
                key={key}
                className={cx(classes.item, active && classes.active)}
                component={external ? 'a' : Link}
                {...(external ? { href: to, target: '_blank' } : { to })}
                aria-current={active ? 'page' : undefined}
              >
                <Icon />
                {label}
              </ButtonBase>
            );
          })}
        </div>
      ))}
    </nav>
  );
};

export default SectionNav;
