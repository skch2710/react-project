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
    color: "#12AFC0",
    fontSize: 14,
    fontWeight: 750,
    letterSpacing: 4,
  },

  title: {
    color: "#153B72",
    fontSize: { xs: 26, sm: 32 },
    fontWeight: 800,
    letterSpacing: "-0.8px",
  },

  subtitle: {
    color: "#64748B",
    fontSize: 15,
    mt: 1.5,
    fontWeight: 600,
  },

  passwordField: {
    "& input::-ms-reveal, & input::-ms-clear": {
      display: "none",
    },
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
    ml: 0,
    "& .MuiFormControlLabel-label": {
      fontSize: 14,
      color: "#153B72",
    },
  },

  checkbox: {
    color: "#AAB8C9",
    "&.Mui-checked": {
      color: "#153B72",
    },
  },

  link: {
    border: 0,
    background: "transparent",
    padding: 0,
    color: "#12AFC0",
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
    backgroundColor: "#153B72",
    fontSize: 14,
    fontWeight: 600,
    textTransform: "none",
    "&:hover": {
      backgroundColor: "#102F5B",
    },
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: 2,
    my: 0.5,
  },

  dividerText: {
    color: "#64748B",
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
    borderColor: "#153B72",
    color: "#153B72",
    fontSize: 14,
    fontWeight: 600,
    textTransform: "none",
    "&:hover": {
      borderColor: "#12AFC0",
      backgroundColor: "#F0FAFB",
    },
  },
};
