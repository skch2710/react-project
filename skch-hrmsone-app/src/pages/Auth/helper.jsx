import * as Yup from "yup";

export const initialValues = {
  username: "",
  password: "",
  rememberMe: false,
};

export const validationSchema = Yup.object({
  username: Yup.string().trim().required("Email Address is required"),
  password: Yup.string().required("Password is required"),
});
