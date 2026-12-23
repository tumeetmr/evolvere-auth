const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Each validator returns a message to show, or null when the value is fine. */
export function validateEmail(email: string): string | null {
  if (!email.trim()) return "Enter your email.";
  if (!EMAIL_PATTERN.test(email.trim())) return "Enter a valid email address.";
  return null;
}

export function validateNewPassword(password: string): string | null {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[a-z]/i.test(password) || !/\d/.test(password)) {
    return "Password must include a letter and a number.";
  }
  return null;
}

export function validateSignIn(email: string, password: string): string | null {
  return validateEmail(email) ?? (password ? null : "Enter your password.");
}

export function validateSignUp(values: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}): string | null {
  if (!values.name.trim()) return "Enter your name.";
  return (
    validateEmail(values.email) ??
    validateNewPassword(values.password) ??
    (values.password === values.confirmPassword
      ? null
      : "Passwords do not match.")
  );
}
