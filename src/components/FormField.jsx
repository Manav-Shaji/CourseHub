import { Form } from 'react-bootstrap';

// Formik owns the values and validation; this component only renders one field.
function FormField({ form, name, label, controlId, type = 'text', autoComplete, placeholder }) {
  const { values, touched, errors, handleChange, handleBlur } = form;
  return (
    <Form.Group className="mb-3" controlId={controlId}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={values[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        isInvalid={touched[name] && Boolean(errors[name])}
      />
      <Form.Control.Feedback type="invalid">
        {errors[name]}
      </Form.Control.Feedback>
    </Form.Group>
  );
}

export default FormField;
