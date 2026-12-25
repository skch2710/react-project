import { Box, Typography } from "@mui/material";

import { loginLayoutStyles as styles } from "./styles";
import hrmsOneLogo from "../../../assets/images/hrmsone-logo.svg";
import hrTeamIllustration from "../../../assets/images/hr-illustration.png";

const LeftPannel = () => {
  return (
    <Box sx={styles.leftPannel}>
      {/* Brand Logo */}
      <Box
        component="img"
        src={hrmsOneLogo}
        alt="HRMSOne"
        sx={styles.logo}
      />

      {/* Brand Content */}
      <Box sx={styles.brandContent}>
        <Typography sx={styles.heading}>
          Your people.
          <br />
          Your <Box component="span">platform.</Box>
        </Typography>

        <Typography sx={styles.tagline}>
          Manage. Empower. Grow.
          <br />A smarter HR experience for a better tomorrow.
        </Typography>

        <Box sx={styles.accentLine} />

        <Box
          component="img"
          src={hrTeamIllustration}
          alt="HR team collaboration"
          sx={styles.illustration}
        />
      </Box>
    </Box>
  );
};

export default LeftPannel;
