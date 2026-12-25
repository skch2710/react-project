import React, { memo } from "react";
import { FastField, getIn } from "formik";
import TextField from "./TextField";

const shouldUpdateField = (nextProps, currentProps) => {
  const name = currentProps.name;
  const nextFormik = nextProps.formik;
  const currentFormik = currentProps.formik;

  return (
    nextProps.name !== name ||
    getIn(nextFormik.values, name) !== getIn(currentFormik.values, name) ||
    getIn(nextFormik.errors, name) !== getIn(currentFormik.errors, name) ||
    getIn(nextFormik.touched, name) !== getIn(currentFormik.touched, name) ||
    Object.keys(currentProps).length !== Object.keys(nextProps).length ||
    nextFormik.isSubmitting !== currentFormik.isSubmitting ||
    nextProps.type !== currentProps.type ||
    nextProps.slotProps !== currentProps.slotProps
  );
};

const FormikTextField = memo(
  ({
    name,
    label,
    required = false,
    type = "text",
    inputProps,
    regex,
    ...props
  }) => {
    return (
      <FastField
        name={name}
        type={type}
        slotProps={props.slotProps}
        shouldUpdate={shouldUpdateField}
      >
        {({ field, meta, form }) => {
          const handleChange = (event) => {
            let value = event.target.value;
            if (regex && !regex.test(value)) {
              return;
            }
            form.setFieldValue(name, value);
          };

          return (
            <TextField
              {...field}
              {...props}
              name={name}
              label={label}
              type={type}
              required={required}
              onChange={handleChange}
              slotProps={{
                ...props.slotProps,
                htmlInput: {
                  ...inputProps,
                  ...props.slotProps?.htmlInput,
                },
              }}
              error={meta.touched && Boolean(meta.error)}
              helperText={meta.touched && meta.error}
            />
          );
        }}
      </FastField>
    );
  },
);

export default FormikTextField;
