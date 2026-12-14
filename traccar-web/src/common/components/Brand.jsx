import { useTheme } from '@mui/material/styles';
import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(1.25),
    color: theme.palette.text.primary,
    textDecoration: 'none',
  },
  word: {
    fontFamily: theme.typography.h1.fontFamily,
    fontWeight: 600,
    fontSize: '1.25rem',
    letterSpacing: '-0.03em',
    lineHeight: 1,
  },
}));

export const BrandMark = ({ size = 28, background, foreground }) => {
  const theme = useTheme();
  const bg = background ?? theme.palette.text.primary;
  const fg = foreground ?? theme.palette.background.default;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill={bg} />
      <path
        d="M7 23C12 23 11 12 16 12S20 20 23 20"
        fill="none"
        stroke={fg}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="23" cy="20" r="3.3" fill={theme.palette.accent.main} />
    </svg>
  );
};

const Brand = ({ href, onClick, markSize = 28, background, foreground, color, iconOnly }) => {
  const { classes } = useStyles();
  const Tag = href || onClick ? 'a' : 'span';
  return (
    <Tag
      className={classes.root}
      href={href}
      onClick={onClick}
      style={color ? { color } : undefined}
      aria-label="SoamTrack"
    >
      <BrandMark size={markSize} background={background} foreground={foreground} />
      {!iconOnly && <span className={classes.word}>SoamTrack</span>}
    </Tag>
  );
};

export default Brand;
