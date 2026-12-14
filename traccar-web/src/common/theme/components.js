import { alpha } from '@mui/material/styles';

const border = (theme) => `1px solid ${theme.palette.divider}`;

export default {
  MuiCssBaseline: {
    styleOverrides: {
      html: {
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      },
      '::selection': {
        backgroundColor: '#F2A20C',
        color: '#15171C',
      },
      '*::-webkit-scrollbar': {
        width: 10,
        height: 10,
      },
      '*::-webkit-scrollbar-track': {
        backgroundColor: 'transparent',
      },
      '*::-webkit-scrollbar-thumb': {
        backgroundColor: 'rgba(128, 145, 136, 0.35)',
        borderRadius: 999,
      },
      '*': {
        scrollbarColor: 'rgba(128, 145, 136, 0.35) transparent',
        scrollbarWidth: 'thin',
      },
      '@media print': {
        body: {
          backgroundColor: '#FFFFFF',
          color: '#15171C',
        },
      },
    },
  },
  MuiUseMediaQuery: {
    defaultProps: {
      noSsr: true,
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        backgroundImage: 'none',
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 16,
        border: border(theme),
        boxShadow: 'none',
        backgroundImage: 'none',
      }),
    },
  },
  MuiCardContent: {
    styleOverrides: {
      root: {
        padding: 20,
        '&:last-child': {
          paddingBottom: 20,
        },
      },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundImage: 'none',
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        boxShadow: 'none',
        borderBottom: border(theme),
      }),
    },
  },
  MuiToolbar: {
    styleOverrides: {
      root: ({ theme }) => ({
        minHeight: 64,
        [theme.breakpoints.down('sm')]: {
          minHeight: 56,
        },
      }),
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: {
        backgroundImage: 'none',
      },
    },
  },
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        textTransform: 'none',
        borderRadius: 10,
        fontWeight: 600,
        letterSpacing: 0,
        boxShadow: 'none',
        '&:hover': {
          boxShadow: 'none',
        },
        '&.Mui-focusVisible': {
          outline: `3px solid ${alpha(theme.palette.primary.main, 0.25)}`,
          outlineOffset: 2,
        },
      }),
      sizeMedium: {
        height: 40,
      },
      sizeLarge: {
        height: 48,
      },
      containedPrimary: ({ theme }) => ({
        '&:hover': {
          backgroundColor: theme.palette.primary.dark,
        },
      }),
      outlined: ({ theme }) => ({
        borderColor: theme.palette.divider,
        color: theme.palette.text.primary,
        '&:hover': {
          borderColor: theme.palette.primary.main,
          backgroundColor: alpha(theme.palette.primary.main, 0.04),
        },
      }),
      text: ({ theme }) => ({
        '&:hover': {
          backgroundColor: alpha(theme.palette.primary.main, 0.06),
        },
      }),
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 10,
        '&:hover': {
          backgroundColor: alpha(theme.palette.primary.main, 0.08),
        },
      }),
      sizeSmall: {
        padding: 7,
      },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        borderRadius: 10,
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: alpha(theme.palette.text.primary, 0.2),
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: alpha(theme.palette.text.primary, 0.45),
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.primary.main,
          borderWidth: 1.5,
        },
      }),
      input: {
        fontSize: '0.9375rem',
      },
    },
  },
  MuiInputLabel: {
    styleOverrides: {
      root: {
        fontWeight: 500,
      },
    },
  },
  MuiFormControl: {
    defaultProps: {
      size: 'small',
    },
  },
  MuiFormHelperText: {
    styleOverrides: {
      root: {
        marginLeft: 4,
      },
    },
  },
  MuiSelect: {
    styleOverrides: {
      select: {
        fontSize: '0.9375rem',
      },
    },
  },
  MuiListSubheader: {
    styleOverrides: {
      root: {
        backgroundColor: 'transparent',
      },
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 10,
        minHeight: 44,
        margin: theme.spacing(0.25, 1),
        padding: theme.spacing(1, 1.5),
        '&.Mui-selected': {
          backgroundColor: alpha(theme.palette.primary.main, 0.1),
          color: theme.palette.primary.main,
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.14),
          },
        },
      }),
    },
  },
  MuiListItemIcon: {
    styleOverrides: {
      root: ({ theme }) => ({
        minWidth: 36,
        color: theme.palette.text.secondary,
      }),
    },
  },
  MuiListItemText: {
    styleOverrides: {
      primary: {
        fontSize: '0.875rem',
        fontWeight: 500,
      },
      secondary: {
        fontSize: '0.75rem',
      },
    },
  },
  MuiBottomNavigation: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: 64,
        backgroundColor: theme.palette.background.paper,
      }),
    },
  },
  MuiBottomNavigationAction: {
    styleOverrides: {
      root: ({ theme }) => ({
        minWidth: 60,
        color: theme.palette.text.secondary,
        '& .MuiSvgIcon-root': {
          transition: theme.transitions.create(['background-color', 'color', 'padding'], {
            duration: theme.transitions.duration.shorter,
          }),
        },
        '&.Mui-selected': {
          color: theme.palette.primary.main,
          '& .MuiSvgIcon-root': {
            backgroundColor: theme.palette.accent.main,
            color: theme.palette.accent.contrastText,
            borderRadius: 999,
            padding: 6,
            boxSizing: 'content-box',
          },
        },
      }),
      label: {
        fontSize: '0.6875rem',
        fontWeight: 600,
        '&.Mui-selected': {
          fontSize: '0.6875rem',
        },
      },
    },
  },
  MuiTable: {
    styleOverrides: {
      root: {
        borderCollapse: 'separate',
        borderSpacing: 0,
      },
    },
  },
  MuiTableHead: {
    styleOverrides: {
      root: ({ theme }) => ({
        '& .MuiTableCell-root': {
          backgroundColor: theme.palette.background.default,
          color: theme.palette.text.secondary,
          fontSize: '0.6875rem',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          borderBottom: border(theme),
          whiteSpace: 'nowrap',
        },
      }),
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderColor: theme.palette.divider,
        padding: theme.spacing(1.5, 2),
        fontSize: '0.875rem',
        '@media print': {
          color: theme.palette.alwaysDark.main,
        },
      }),
      sizeSmall: {
        padding: '8px 12px',
      },
    },
  },
  MuiTableRow: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&:hover': {
          backgroundColor: alpha(theme.palette.primary.main, 0.035),
        },
        '&:last-child .MuiTableCell-root': {
          borderBottom: 0,
        },
      }),
    },
  },
  MuiChip: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 999,
        fontWeight: 600,
        height: 26,
        backgroundColor: theme.palette.action.hover,
      }),
      outlined: ({ theme }) => ({
        borderColor: theme.palette.divider,
        backgroundColor: 'transparent',
      }),
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 10,
        border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
        fontWeight: 500,
      }),
      standardSuccess: ({ theme }) => ({
        borderColor: alpha(theme.palette.success.main, 0.22),
      }),
      standardWarning: ({ theme }) => ({
        borderColor: alpha(theme.palette.warning.main, 0.25),
      }),
      standardError: ({ theme }) => ({
        borderColor: alpha(theme.palette.error.main, 0.25),
      }),
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRadius: 16,
        border: border(theme),
        backgroundImage: 'none',
        boxShadow:
          theme.palette.mode === 'light'
            ? '0 24px 64px rgba(12, 26, 20, 0.16)'
            : '0 24px 64px rgba(0, 0, 0, 0.45)',
      }),
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        fontFamily: theme.typography.h5.fontFamily,
        fontWeight: 700,
        fontSize: '1.125rem',
      }),
    },
  },
  MuiDialogContent: {
    styleOverrides: {
      root: {
        paddingTop: 16,
      },
    },
  },
  MuiMenu: {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRadius: 12,
        border: border(theme),
        boxShadow:
          theme.palette.mode === 'light'
            ? '0 12px 32px rgba(12, 26, 20, 0.12)'
            : '0 12px 32px rgba(0, 0, 0, 0.4)',
        marginTop: 6,
      }),
      list: {
        padding: 6,
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 8,
        minHeight: 36,
        fontSize: '0.875rem',
        '&.Mui-selected': {
          backgroundColor: alpha(theme.palette.primary.main, 0.1),
        },
      }),
    },
  },
  MuiPopover: {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRadius: 12,
        border: border(theme),
        boxShadow:
          theme.palette.mode === 'light'
            ? '0 12px 32px rgba(12, 26, 20, 0.12)'
            : '0 12px 32px rgba(0, 0, 0, 0.4)',
      }),
    },
  },
  MuiTooltip: {
    defaultProps: {
      enterDelay: 500,
      enterNextDelay: 500,
    },
    styleOverrides: {
      tooltip: ({ theme }) => ({
        backgroundColor: theme.palette.alwaysDark.main,
        color: '#FFFFFF',
        fontSize: '0.75rem',
        fontWeight: 500,
        borderRadius: 6,
        padding: '6px 10px',
      }),
      arrow: ({ theme }) => ({
        color: theme.palette.alwaysDark.main,
      }),
    },
  },
  MuiTabs: {
    styleOverrides: {
      root: {
        minHeight: 44,
      },
      indicator: ({ theme }) => ({
        height: 3,
        borderRadius: 999,
        backgroundColor: theme.palette.primary.main,
      }),
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        textTransform: 'none',
        fontWeight: 600,
        minHeight: 44,
      },
    },
  },
  MuiFab: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 14,
        boxShadow:
          theme.palette.mode === 'light'
            ? '0 10px 24px rgba(12, 107, 78, 0.28)'
            : '0 10px 24px rgba(0, 0, 0, 0.4)',
      }),
    },
  },
  MuiAvatar: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        fontWeight: 700,
      }),
    },
  },
  MuiBadge: {
    styleOverrides: {
      badge: {
        fontWeight: 700,
      },
    },
  },
  MuiLink: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.primary.main,
        textDecorationColor: alpha(theme.palette.primary.main, 0.4),
        textUnderlineOffset: 3,
      }),
    },
  },
  MuiDivider: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderColor: theme.palette.divider,
      }),
    },
  },
  MuiLinearProgress: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: 6,
        borderRadius: 999,
        backgroundColor: alpha(theme.palette.primary.main, 0.12),
      }),
      bar: ({ theme }) => ({
        borderRadius: 999,
        backgroundColor: theme.palette.primary.main,
      }),
    },
  },
  MuiSnackbar: {
    defaultProps: {
      anchorOrigin: {
        vertical: 'bottom',
        horizontal: 'center',
      },
    },
  },
};
