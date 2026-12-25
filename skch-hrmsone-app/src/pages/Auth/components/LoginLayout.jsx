import { Box } from "@mui/material";

import LeftPannel from "./LeftPannel";
import RightPannel from "./RightPannel";
import Footer from "./Footer";

import { loginLayoutStyles as styles } from "./styles";

const LoginLayout = ({ children }) => {
  return (
    <Box sx={styles.root}>
      <Box sx={styles.content}>
        <LeftPannel />
        <RightPannel>{children}</RightPannel>
      </Box>
      <Footer />
    </Box>
  );
};

export default LoginLayout;
