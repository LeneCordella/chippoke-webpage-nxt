"use client";

import { useAuth } from "@/providers/AuthProvider";
import styles from "./page.module.css";

export default function LoginPage() {
  const { user, loading, login, logout } = useAuth();

  return (
    <main className={styles.container}>
      {loading ? (
        <p>Loading...</p>
      ) : user ? (
        <>
          <h3>Hi {user.name || user.email} 👋</h3>
          <button type="button" className={styles.btnSiwg} onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <button type="button" className={styles.btnSiwg} onClick={login}>
          Sign in with Google
        </button>
      )}
    </main>
  );
}
