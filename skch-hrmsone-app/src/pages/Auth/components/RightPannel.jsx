import { Box } from "@mui/material";

import { loginLayoutStyles as styles } from "./styles";

const RightPannel = ({ children }) => {
  return (
    <Box sx={styles.rightPannel}>
      <Box sx={styles.formContainer}>{children}</Box>
    </Box>
  );
};

export default RightPannel;
