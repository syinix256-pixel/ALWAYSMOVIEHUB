// Admin credentials — change these in production!
export const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "alway2024!",
};

export const ADMIN_SESSION_KEY = "alway_admin_session";

export function loginAdmin(username: string, password: string): boolean {
  if (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  ) {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        ADMIN_SESSION_KEY,
        JSON.stringify({ loggedIn: true, username, loginTime: Date.now() })
      );
    }
    return true;
  }
  return false;
}

export function logoutAdmin(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(ADMIN_SESSION_KEY);
  }
}

export function isAdminLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const session = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!session) return false;
    const parsed = JSON.parse(session);
    return parsed.loggedIn === true;
  } catch {
    return false;
  }
}
