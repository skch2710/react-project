import theme from "../../../theme/theme.jsx";

const authColors = theme.colors.auth;

export const loginLayoutStyles = {
  root: {
    height: "100dvh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: authColors.canvas,
    overflow: "hidden",
    "@media (max-width: 600px)": {
      height: "auto",
      minHeight: "100dvh",
      overflow: "visible",
    },
    "@media (max-height: 680px) and (min-width: 601px)": {
      height: "auto",
      minHeight: "100dvh",
      overflow: "visible",
    },
  },

  content: {
    flex: 1,
    minHeight: 0,
    display: "grid",
    gridTemplateColumns: "52% 48%",
    "@media (max-width: 900px)": {
      gridTemplateColumns: "42% 58%",
    },
    "@media (max-width: 600px)": {
      display: "flex",
      flexDirection: "column",
    },
    "@media (max-height: 680px) and (min-width: 601px)": {
      minHeight: 620,
      flex: "1 0 auto",
    },
  },

  leftPannel: {
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    background: `linear-gradient(145deg, ${authColors.panelStart} 0%, ${authColors.panelEnd} 100%)`,
    padding: { xs: 2, md: 4, lg: "16px 36px 0" },
    overflow: "hidden",

    "@media (max-width: 600px)": {
      minHeight: "auto",
      padding: "16px 16px 0",
      alignItems: "center",
      background: "transparent",
    },
  },

  logo: {
    width: { xs: 155, md: 190, lg: 230 },
    height: "auto",
    objectFit: "contain",
    flexShrink: 0,
  },

  brandContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    mt: 1,
    minHeight: 0,
    overflow: "hidden",

    "@media (max-width: 600px)": {
      display: "none",
    },
  },

  heading: {
    ml: 3.5,
    fontSize: { sm: 26, md: 32, lg: 38 },
    fontWeight: 900,
    lineHeight: 1,
    letterSpacing: "-1px",
    color: authColors.primary,
    "& span": {
      color: authColors.accent,
    },
  },

  tagline: {
    ml: 3.5,
    mt: 1,
    fontWeight: 600,
    color: authColors.tagline,
    fontSize: { sm: 12, md: 14, lg: 16 },
    lineHeight: 1.2,
  },

  accentLine: {
    width: 65,
    height: 6,
    borderRadius: 5,
    backgroundColor: authColors.accent,
    mt: 2,
    ml: 3.5,
    flexShrink: 0,
  },

  illustration: {
    width: "calc(100% + 72px)",
    maxWidth: "none",
    minHeight: 0,
    objectFit: "fill",
    mt: 1.5,
    alignSelf: "center",
    flex: "1 1 0",
    "@media (max-width: 900px)": {
      width: "100%",
      maxWidth: 600,
      minHeight: "auto",
      height: "auto",
      maxHeight: "40vh",
      objectFit: "contain",
      flex: "0 1 auto",
    },
  },

  rightPannel: {
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: { xs: 2.5, sm: 4, md: 4, lg: 4 },
  },

  formContainer: {
    width: "100%",
    maxWidth: 510,
  },

  footer: {
    position: "sticky",
    bottom: 0,
    zIndex: 1,
    minHeight: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    paddingX: { xs: 2, md: 4 },
    backgroundColor: authColors.footerBackground,
  },

  footerText: {
    fontSize: 12,
    color: authColors.footerText,
  },
};
