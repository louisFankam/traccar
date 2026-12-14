import { useDeferredValue, useMemo, useRef, useState } from 'react';
import {
  InputAdornment,
  MenuItem,
  Pagination,
  Select,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  useMediaQuery,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { makeStyles } from 'tss-react/mui';
import { useLocalization } from '../common/components/LocalizationProvider';
import PublicLayout from './PublicLayout';
import getContent from './content';
import devices from './data/devices.json';
import protocols from './data/protocols.json';

const PAGE_SIZES = [25, 50, 100];

const useStyles = makeStyles()((theme) => ({
  container: {
    width: '100%',
    maxWidth: 1160,
    margin: '0 auto',
    padding: theme.spacing(8, 3, 10),
    boxSizing: 'border-box',
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(5, 2, 7),
    },
  },
  title: {
    margin: 0,
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: 'clamp(2rem, 4.4vw, 3rem)',
    lineHeight: 1.08,
    letterSpacing: '-0.035em',
  },
  intro: {
    margin: theme.spacing(2, 0, 4),
    maxWidth: 640,
    fontSize: '1.0625rem',
    lineHeight: 1.6,
    color: theme.palette.text.secondary,
  },
  controls: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },
  search: {
    flex: '1 1 320px',
    maxWidth: 560,
  },
  count: {
    scrollMarginTop: 92,
    marginBottom: theme.spacing(1.5),
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
    fontVariantNumeric: 'tabular-nums',
  },
  tableWrap: {
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: 16,
    backgroundColor: theme.palette.background.paper,
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
    '& th, & td': {
      padding: theme.spacing(1.5, 2),
      textAlign: 'left',
      borderBottom: `1px solid ${theme.palette.divider}`,
      overflowWrap: 'anywhere',
    },
    '& th': {
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: theme.palette.text.secondary,
      backgroundColor: theme.palette.background.raised,
    },
    '& tbody tr:last-child td': {
      borderBottom: 'none',
    },
    '& td': {
      fontVariantNumeric: 'tabular-nums',
    },
  },
  nameColumn: {
    width: '52%',
  },
  portColumn: {
    width: 84,
  },
  protocol: {
    padding: 0,
    border: 'none',
    background: 'none',
    font: 'inherit',
    color: 'inherit',
    cursor: 'pointer',
    textDecoration: 'underline',
    textDecorationColor: theme.palette.divider,
    textUnderlineOffset: 3,
    '&:hover': {
      textDecorationColor: theme.palette.text.primary,
    },
  },
  empty: {
    padding: theme.spacing(5, 3),
    color: theme.palette.text.secondary,
    lineHeight: 1.6,
  },
  letters: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(0.5),
    marginBottom: theme.spacing(2),
  },
  letter: {
    minWidth: 32,
    height: 32,
    padding: theme.spacing(0, 1),
    border: `1px solid transparent`,
    borderRadius: 8,
    background: 'none',
    font: 'inherit',
    fontSize: '0.8125rem',
    fontWeight: 500,
    color: theme.palette.text.secondary,
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: theme.palette.background.raised,
      color: theme.palette.text.primary,
    },
  },
  letterActive: {
    backgroundColor: theme.palette.text.primary,
    color: theme.palette.background.default,
    '&:hover': {
      backgroundColor: theme.palette.text.primary,
      color: theme.palette.background.default,
    },
  },
  footerBar: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    marginTop: theme.spacing(2.5),
  },
  perPage: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
  },
  help: {
    marginTop: theme.spacing(6),
    padding: theme.spacing(3),
    borderRadius: 16,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    maxWidth: 720,
  },
  helpTitle: {
    margin: 0,
    fontFamily: theme.typography.h1.fontFamily,
    fontSize: '1.125rem',
    fontWeight: 600,
    letterSpacing: '-0.015em',
  },
  helpText: {
    margin: theme.spacing(1, 0, 0),
    lineHeight: 1.6,
    color: theme.palette.text.secondary,
  },
  source: {
    marginTop: theme.spacing(3),
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
  },
}));

const byName = (a, b) => a[0].localeCompare(b[0], 'en', { numeric: true, sensitivity: 'base' });
const sortedDevices = [...devices].sort(byName);
const initial = (name) => (/^[a-z]/i.test(name) ? name[0].toUpperCase() : '#');
const letters = [...new Set(sortedDevices.map(([name]) => initial(name)))].sort();

const modelCount = protocols.reduce((counts, [name]) => {
  counts[name] = 0;
  return counts;
}, {});
devices.forEach(([, protocol]) => {
  modelCount[protocol] += 1;
});

const matches = (query, ...fields) => {
  const haystack = fields.join(' ').toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
};

const SupportedPage = () => {
  const { classes, cx } = useStyles();
  const { language } = useLocalization();
  const text = getContent(language).supported;

  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('models');
  const [letter, setLetter] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);
  const topRef = useRef(null);
  const compact = useMediaQuery((theme) => theme.breakpoints.down('sm'));
  const deferredQuery = useDeferredValue(query);

  const rows = useMemo(
    () =>
      tab === 'models'
        ? sortedDevices.filter(
            ([name, protocol]) =>
              (!letter || initial(name) === letter) && matches(deferredQuery, name, protocol),
          )
        : protocols.filter(([name, port]) => matches(deferredQuery, name, port)),
    [tab, deferredQuery, letter],
  );
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * pageSize;
  const visible = rows.slice(start, start + pageSize);

  const changeQuery = (value) => {
    setQuery(value);
    setPage(1);
  };

  const changeLetter = (value) => {
    setLetter(value);
    setPage(1);
  };

  const goTo = (value) => {
    setPage(value);
    topRef.current?.scrollIntoView({ block: 'start' });
  };

  const pickProtocol = (protocol) => {
    setTab('models');
    setLetter('');
    changeQuery(protocol);
  };

  const host = window.location.hostname;

  return (
    <PublicLayout>
      <div className={classes.container}>
        <h1 className={classes.title}>{text.title}</h1>
        <p className={classes.intro}>{text.intro(devices.length, protocols.length)}</p>

        <div className={classes.controls}>
          <TextField
            className={classes.search}
            size="medium"
            type="search"
            placeholder={text.search}
            value={query}
            autoFocus
            onChange={(event) => changeQuery(event.target.value)}
            slotProps={{
              htmlInput: { 'aria-label': text.search },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <ToggleButtonGroup
            exclusive
            size="small"
            value={tab}
            onChange={(event, value) => {
              if (value) {
                setTab(value);
                setLetter('');
                setPage(1);
              }
            }}
          >
            <ToggleButton value="models">{text.tabs.models}</ToggleButton>
            <ToggleButton value="protocols">{text.tabs.protocols}</ToggleButton>
          </ToggleButtonGroup>
        </div>

        {tab === 'models' && (
          <div className={classes.letters}>
            {['', ...letters].map((value) => (
              <button
                key={value || 'all'}
                type="button"
                className={cx(classes.letter, letter === value && classes.letterActive)}
                aria-pressed={letter === value}
                onClick={() => changeLetter(value)}
              >
                {value || text.all}
              </button>
            ))}
          </div>
        )}

        <div ref={topRef} className={classes.count} aria-live="polite">
          {rows.length > 0
            ? `${text.results(rows.length)}, ${text.range(start + 1, start + visible.length, rows.length)}`
            : text.results(0)}
        </div>

        <div className={classes.tableWrap}>
          {rows.length === 0 ? (
            <div className={classes.empty}>{text.empty}</div>
          ) : (
            <table className={classes.table}>
              <thead>
                <tr>
                  {tab === 'models' ? (
                    <>
                      <th className={classes.nameColumn}>{text.columns.model}</th>
                      <th>{text.columns.protocol}</th>
                      <th className={classes.portColumn}>{text.columns.port}</th>
                    </>
                  ) : (
                    <>
                      <th className={classes.nameColumn}>{text.columns.protocol}</th>
                      <th>{text.columns.devices}</th>
                      <th className={classes.portColumn}>{text.columns.port}</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {tab === 'models'
                  ? visible.map(([name, protocol, port], index) => (
                      <tr key={`${name}-${index}`}>
                        <td>{name}</td>
                        <td>
                          <button
                            type="button"
                            className={classes.protocol}
                            onClick={() => pickProtocol(protocol)}
                          >
                            {protocol}
                          </button>
                        </td>
                        <td>{port}</td>
                      </tr>
                    ))
                  : visible.map(([name, port]) => (
                      <tr key={name}>
                        <td>{name}</td>
                        <td>{modelCount[name]}</td>
                        <td>{port}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          )}
        </div>

        {rows.length > PAGE_SIZES[0] && (
          <div className={classes.footerBar}>
            <Pagination
              count={pageCount}
              page={current}
              onChange={(event, value) => goTo(value)}
              siblingCount={compact ? 0 : 1}
              boundaryCount={1}
              shape="rounded"
              showFirstButton={!compact}
              showLastButton={!compact}
              getItemAriaLabel={(type, itemPage) =>
                type === 'page' ? `${text.page} ${itemPage}` : type
              }
            />
            <label className={classes.perPage}>
              {text.perPage}
              <Select
                size="small"
                value={pageSize}
                onChange={(event) => {
                  setPageSize(event.target.value);
                  setPage(1);
                }}
              >
                {PAGE_SIZES.map((size) => (
                  <MenuItem key={size} value={size}>
                    {size}
                  </MenuItem>
                ))}
              </Select>
            </label>
          </div>
        )}

        <div className={classes.help}>
          <h2 className={classes.helpTitle}>{text.howTitle}</h2>
          <p className={classes.helpText}>{text.howText(host)}</p>
        </div>
        <div className={classes.source}>{text.source}</div>
      </div>
    </PublicLayout>
  );
};

export default SupportedPage;
