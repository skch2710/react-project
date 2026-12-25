import theme from "../../../theme/theme.jsx";

const authColors = theme.colors.auth;

export const loginFormStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    width: "100%",
  },

  header: {
    textAlign: "center",
  },

  welcome: {
    color: authColors.accent,
    fontSize: 14,
    fontWeight: 750,
    letterSpacing: 4,
  },

  title: {
    color: authColors.primary,
    fontSize: { xs: 26, sm: 32 },
    fontWeight: 800,
    letterSpacing: "-0.8px",
  },

  subtitle: {
    color: authColors.textSecondary,
    fontSize: 15,
    mt: 1.5,
    fontWeight: 600,
  },

  passwordField: {
    "& input::-ms-reveal, & input::-ms-clear": {
      display: "none",
    },
  },

  fieldIcon: {
    color: authColors.textSecondary,
  },

  options: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 1,
    mt: -0.5,
  },

  rememberMe: {
    "& .MuiFormControlLabel-label": {
      fontSize: 14,
      color: authColors.primary,
    },
  },

  checkbox: {
    color: authColors.checkbox,
    "&.Mui-checked": {
      color: authColors.primary,
    },
  },

  link: {
    border: 0,
    background: "transparent",
    padding: 0,
    color: authColors.accent,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
    "&:hover": {
      textDecoration: "underline",
    },
  },

  loginButton: {
    minHeight: 42,
    borderRadius: 2,
    backgroundColor: authColors.primary,
    fontSize: 14,
    fontWeight: 600,
    textTransform: "none",
    "&:hover": {
      backgroundColor: authColors.primaryHover,
    },
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: 2,
    my: 0.5,
  },

  dividerText: {
    color: authColors.textSecondary,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 1,
    whiteSpace: "nowrap",
  },

  ssoContent: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 1,
    lineHeight: 1,
  },

  ssoIcon: {
    fontSize: 20,
  },

  ssoButton: {
    minHeight: 42,
    borderRadius: 2,
    borderColor: authColors.primary,
    color: authColors.primary,
    fontSize: 14,
    fontWeight: 600,
    textTransform: "none",
    "&:hover": {
      borderColor: authColors.accent,
      backgroundColor: authColors.hoverSurface,
    },
  },
};
