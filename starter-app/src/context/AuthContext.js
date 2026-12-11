import { createContext, useContext, useEffect, useState } from 'react';
import { login, register as registerAccount } from '../api/auth';
import { apiRequest } from '../api/client';
import { clearSession, loadSession, saveSession } from '../lib/sessionStorage';

// Done for you. Shared sign-in state for the whole app.
//
// Any component inside AuthProvider can call useAuth() and get:
//   token        the signed-in user's token, or null
//   user         { id, name, email }, or null
//   isSignedIn   true when there's a session
//   isRestoring  true while the app checks for a saved session at startup
//   signIn       signIn({ email, password }): signs in, or throws with the server's message
//   register     register({ name, email, password }): creates an account and signs in as it
//   signOut      signOut(): forgets the session, on the device as well
//
// The session is saved on the device, so the user stays signed in after the app restarts.

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // The token and the user always change together, so they're one piece of state.
  const [session, setSession] = useState(null);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  // Runs once when the app starts. A saved token is only used if the server still accepts it.
  async function restoreSession() {
    const saved = await loadSession();

    if (saved) {
      try {
        const { user } = await apiRequest('/auth/me', { token: saved.token });
        await startSession({ token: saved.token, user });
      } catch (error) {
        if (error.status === 401) {
          // The server rejected the token: it expired, or the account no longer exists.
          await clearSession();
        } else {
          // The server couldn't be reached. That says nothing about the token, so keep the session.
          setSession(saved);
        }
      }
    }

    setIsRestoring(false);
  }

  // Signing in, registering and restoring all end here: keep the session in state, and save it.
  async function startSession({ token, user }) {
    setSession({ token, user });
    await saveSession({ token, user });
  }

  async function signIn({ email, password }) {
    await startSession(await login({ email, password }));
  }

  async function register({ name, email, password }) {
    await startSession(await registerAccount({ name, email, password }));
  }

  async function signOut() {
    setSession(null);
    await clearSession();
  }

  const value = {
    token: session?.token ?? null,
    user: session?.user ?? null,
    isSignedIn: session !== null,
    isRestoring,
    signIn,
    register,
    signOut,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
