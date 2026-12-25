import LoginLayout from "../components/LoginLayout";
import LoginForm from "./LoginForm";

const Login = () => {
  const handleLogin = async (values) => {
    // Connect your existing authentication API
    // values.username
    // values.password
    // values.rememberMe
  };

  const handleForgotPassword = () => {
    // Navigate to Forgot Password
  };

  const handleSSO = () => {
    // Redirect to Spring Security OAuth2 authorization endpoint
  };

  return (
    <LoginLayout>
      <LoginForm
        onLogin={handleLogin}
        onForgotPassword={handleForgotPassword}
        onSSO={handleSSO}
      />
    </LoginLayout>
  );
};

export default Login;
