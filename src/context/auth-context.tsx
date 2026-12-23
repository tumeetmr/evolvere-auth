import { auth, db } from "@/lib/firebase";
import {
    createUserWithEmailAndPassword,
    signOut as fbSignOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    updateProfile,
    type User,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import {
    createContext,
    use,
    useEffect,
    useState,
    type PropsWithChildren,
} from "react";

type AuthValue = {
  user: User | null;
  initializing: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        setInitializing(false);
      }),
    [],
  );

  const value: AuthValue = {
    user,
    initializing,
    signIn: async (email, password) => {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    },
    signUp: async (name, email, password) => {
      const { user: created } = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      // The auth guard switches to the (app) screens as soon as the account exists,
      // so save both copies of the name independently of each other.
      await Promise.all([
        updateProfile(created, { displayName: name.trim() }),
        setDoc(doc(db, "users", created.uid), {
          displayName: name.trim(),
          email: created.email,
          createdAt: serverTimestamp(),
        }),
      ]);
    },
    resetPassword: (email) => sendPasswordResetEmail(auth, email.trim()),
    signOut: () => fbSignOut(auth),
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const ctx = use(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
