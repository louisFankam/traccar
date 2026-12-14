import { makeStyles } from 'tss-react/mui';

export default makeStyles()((theme) => ({
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
  filter: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    '@media print': {
      display: 'none !important',
    },
  },
  filterItem: {
    minWidth: 0,
    flex: '1 1 180px',
    maxWidth: 320,
    [theme.breakpoints.down('sm')]: {
      flexBasis: '100%',
      maxWidth: 'none',
    },
  },
  filterPeriod: {
    flex: '1 1 240px',
    maxWidth: 340,
    [theme.breakpoints.down('sm')]: {
      flexBasis: '100%',
      maxWidth: 'none',
    },
  },
  filterActions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    marginLeft: 'auto',
    [theme.breakpoints.down('sm')]: {
      marginLeft: 0,
      flexBasis: '100%',
    },
  },
  filterAction: {
    flexGrow: 1,
  },
  map: {
    position: 'relative',
    height: 380,
    [theme.breakpoints.down('md')]: {
      height: 280,
    },
    '@media print': {
      display: 'none',
    },
  },
  tablePanel: {
    '&&': {
      overflow: 'auto',
      maxHeight: 'calc(100vh - 260px)',
      minHeight: 160,
    },
    '@media print': {
      '&&': { maxHeight: 'none', overflow: 'visible' },
    },
  },
  columnAction: {
    width: '1%',
    whiteSpace: 'nowrap',
    paddingLeft: theme.spacing(1),
    '@media print': {
      display: 'none',
    },
  },
  columnActionContainer: {
    display: 'flex',
  },
  chart: {
    height: 420,
    padding: theme.spacing(2, 1, 1),
    [theme.breakpoints.down('md')]: {
      height: 320,
    },
  },
  actionCellPadding: {
    '&.MuiTableCell-body': {
      paddingTop: 0,
      paddingBottom: 0,
    },
    '@media print': {
      display: 'none',
    },
  },
}));
