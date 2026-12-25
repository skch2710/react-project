import { Box, Typography } from "@mui/material";

import { loginLayoutStyles as styles } from "./styles";

const Footer = () => {
  return (
    <Box sx={styles.footer}>
      <Typography sx={styles.footerText}>
        © {new Date().getFullYear()} HRMSOne. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
