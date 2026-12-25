import { useState } from "react";
import {
  Box,
  IconButton,
  InputAdornment,
  Typography,
  Divider,
  Alert,
} from "@mui/material";

import {
  EmailOutlined,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  ArrowForward,
  SecurityOutlined,
} from "@mui/icons-material";

import { Formik, Form } from "formik";
import * as Yup from "yup";

import { loginFormStyles as styles } from "./styles";
import FormikTextField from "../../../components/form/FormikTextField";
import FormikCheckBox from "../../../components/checkbox/FormikCheckBox";
import Button from "../../../components/button/Button";

const initialValues = {
  username: "",
  password: "",
  rememberMe: false,
};

const validationSchema = Yup.object({
  username: Yup.string().trim().required("Email Address is required"),

  password: Yup.string().required("Password is required"),
});

const LoginForm = ({ onLogin, onForgotPassword, onSSO }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={async (values, helpers) => {
        try {
          await onLogin?.(values);
        } catch (error) {
          helpers.setStatus(
            error?.message || "Unable to sign in. Please try again.",
          );
        }
      }}
    >
      {({ isSubmitting, status }) => (
        <Form>
          <Box sx={styles.root}>
            {/* Welcome Section */}
            <Box sx={styles.header}>
              <Typography sx={styles.welcome}>WELCOME BACK</Typography>

              <Typography sx={styles.title}>Sign in to your account</Typography>

              <Typography sx={styles.subtitle}>
                Access your HR portal and stay connected.
              </Typography>
            </Box>

            {/* API Error */}
            {status && <Alert severity="error">{status}</Alert>}

            {/* Username */}
            <FormikTextField
              name="username"
              label="Email Address"
              placeholder="Enter your email address"
              fullWidth
              required
              autoComplete="username"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined sx={{ color: "#64748B" }} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            {/* Password */}
            <FormikTextField
              name="password"
              label="Password"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              fullWidth
              required
              autoComplete="current-password"
              sx={styles.passwordField}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined sx={{ color: "#64748B" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        size="small"
                        aria-pressed={showPassword}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <VisibilityOffOutlined />
                        ) : (
                          <VisibilityOutlined />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            {/* Remember Me / Forgot Password */}
            <Box sx={styles.options}>
              <Box sx={styles.rememberMe}>
                <FormikCheckBox
                  name="rememberMe"
                  label="Remember me"
                  size="small"
                  sx={styles.checkbox}
                />
              </Box>

              <Typography
                component="button"
                type="button"
                onClick={onForgotPassword}
                sx={styles.link}
              >
                Forgot password?
              </Typography>
            </Box>

            {/* Sign In */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isSubmitting}
              sx={styles.loginButton}
            >
              {isSubmitting ? "Signing in..." : "Sign in"}

              {!isSubmitting && <ArrowForward sx={{ ml: 1 }} />}
            </Button>

            {/* Divider */}
            <Box sx={styles.divider}>
              <Divider sx={{ flex: 1 }} />

              <Typography sx={styles.dividerText}>OR CONTINUE WITH</Typography>

              <Divider sx={{ flex: 1 }} />
            </Box>

            {/* SSO */}
            <Button
              type="button"
              variant="outlined"
              fullWidth
              onClick={onSSO}
              sx={styles.ssoButton}
            >
              <Box component="span" sx={styles.ssoContent}>
                <SecurityOutlined sx={styles.ssoIcon} />
                <Box component="span">Sign in with SSO</Box>
              </Box>
            </Button>
          </Box>
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;
