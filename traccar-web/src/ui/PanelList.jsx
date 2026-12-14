import { useMemo, useState } from 'react';
import { Typography } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { alpha } from '@mui/material/styles';
import { useTranslation } from '../common/components/LocalizationProvider';
import SearchBox from './SearchBox';
import RowActions from './RowActions';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minHeight: 0,
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1.5),
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  search: {
    flex: 1,
    '& .MuiOutlinedInput-root': {
      borderRadius: 12,
      backgroundColor: theme.palette.background.paper,
    },
  },
  list: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    padding: theme.spacing(1),
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    width: '100%',
    padding: theme.spacing(0.5, 0.5, 0.5, 1.5),
    borderRadius: 12,
    textAlign: 'left',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: theme.palette.background.raised,
    },
  },
  selected: {
    backgroundColor: alpha(theme.palette.accent.main, 0.16),
    '&:hover': {
      backgroundColor: alpha(theme.palette.accent.main, 0.22),
    },
  },
  name: {
    flex: 1,
    minWidth: 0,
    padding: theme.spacing(0.75, 0),
    fontSize: '0.9375rem',
    fontWeight: 500,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  empty: {
    padding: theme.spacing(3, 2),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  },
}));

/**
 * Searchable list for the floating map panel. Selecting a row calls onSelect(id);
 * each row has the shared "..." actions menu (edit / remove).
 */
const PanelList = ({
  items,
  selectedId,
  onSelect,
  toolbarExtra,
  editPath,
  endpoint,
  onReload,
  readonly,
}) => {
  const { classes, cx } = useStyles();
  const t = useTranslation();
  const [keyword, setKeyword] = useState('');

  const filtered = useMemo(() => {
    const needle = keyword.trim().toLowerCase();
    return needle ? items.filter((item) => item.name?.toLowerCase().includes(needle)) : items;
  }, [items, keyword]);

  return (
    <div className={classes.root}>
      <div className={classes.toolbar}>
        <div className={classes.search}>
          <SearchBox keyword={keyword} setKeyword={setKeyword} />
        </div>
        {toolbarExtra}
      </div>
      <div className={classes.list}>
        {filtered.length === 0 && (
          <Typography variant="body2" className={classes.empty}>
            {t('sharedNoData')}
          </Typography>
        )}
        {filtered.map((item) => (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            className={cx(classes.row, item.id === selectedId && classes.selected)}
            onClick={() => onSelect(item.id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                onSelect(item.id);
              }
            }}
          >
            <span className={classes.name}>{item.name}</span>
            <span onClick={(event) => event.stopPropagation()} role="presentation">
              <RowActions
                itemId={item.id}
                editPath={editPath}
                endpoint={endpoint}
                onReload={onReload}
                readonly={readonly}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PanelList;
