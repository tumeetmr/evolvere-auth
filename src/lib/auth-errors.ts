import { FirebaseError } from "firebase/app";

const FALLBACK = "Something went wrong. Please try again.";

const MESSAGES: Record<string, string> = {
  "auth/email-already-in-use":
    "An account with this email already exists. Try signing in instead.",
  "auth/invalid-credential": "Incorrect email or password.",
  "auth/user-not-found": "Incorrect email or password.",
  "auth/wrong-password": "Incorrect email or password.",
  "auth/weak-password": "Please choose a stronger password.",
  "auth/password-does-not-meet-requirements":
    "Please choose a stronger password.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/too-many-requests":
    "Too many attempts. Please wait a few minutes and try again.",
  "auth/network-request-failed":
    "No connection. Check your internet and try again.",
  "auth/operation-not-allowed":
    "Email and password sign-in is not enabled for this app.",
};

export function friendlyAuthError(error: unknown): string {
  if (error instanceof FirebaseError) return MESSAGES[error.code] ?? FALLBACK;
  return FALLBACK;
}
