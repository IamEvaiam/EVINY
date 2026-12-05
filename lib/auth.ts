// Connexion à l'espace membre via l'API Supabase (sans dépendance supplémentaire).
// La sécurité des données est assurée côté Supabase par les règles RLS.

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
const STORE = "eviny-session";

export type Session = { access_token: string; refresh_token: string; expires_at: number; email: string };
export type Profile = { id: string; email: string; display_name: string; role: "manager" | "creatrice"; must_change_password: boolean };

export const isConfigured = () => Boolean(URL && KEY);

function save(s: Session | null) {
  try {
    if (s) localStorage.setItem(STORE, JSON.stringify(s));
    else localStorage.removeItem(STORE);
  } catch {
    /* stockage indisponible : la session reste en mémoire le temps de la visite */
  }
}

function read(): Session | null {
  try {
    const raw = localStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

async function call<T>(path: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  const { token, headers, ...rest } = init;
  const res = await fetch(`${URL}${path}`, {
    ...rest,
    headers: {
      apikey: KEY,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const msg = data?.msg || data?.message || data?.error_description || data?.error || `Erreur ${res.status}`;
    throw new Error(String(msg));
  }
  return data as T;
}

type TokenResponse = { access_token: string; refresh_token: string; expires_in: number; user: { email: string } };

function toSession(t: TokenResponse): Session {
  return {
    access_token: t.access_token,
    refresh_token: t.refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + t.expires_in,
    email: t.user.email,
  };
}

export async function signIn(email: string, password: string): Promise<Session> {
  const t = await call<TokenResponse>("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
  });
  const s = toSession(t);
  save(s);
  return s;
}

/** Session valide (rafraîchie si besoin), ou null si personne n'est connecté */
export async function getSession(): Promise<Session | null> {
  const s = read();
  if (!s) return null;
  if (s.expires_at - 60 > Date.now() / 1000) return s;
  try {
    const t = await call<TokenResponse>("/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      body: JSON.stringify({ refresh_token: s.refresh_token }),
    });
    const fresh = toSession(t);
    save(fresh);
    return fresh;
  } catch {
    save(null);
    return null;
  }
}

export async function signOut(s: Session | null) {
  if (s) {
    try {
      await call("/auth/v1/logout", { method: "POST", token: s.access_token });
    } catch {
      /* la session locale est supprimée quoi qu'il arrive */
    }
  }
  save(null);
}

export async function getMyProfile(s: Session): Promise<Profile | null> {
  const rows = await call<Profile[]>(`/rest/v1/profiles?select=*&email=eq.${encodeURIComponent(s.email)}`, { token: s.access_token });
  return rows[0] ?? null;
}

export async function listProfiles(s: Session): Promise<Profile[]> {
  return call<Profile[]>("/rest/v1/profiles?select=*&order=role.asc", { token: s.access_token });
}

export async function changePassword(s: Session, password: string) {
  await call("/auth/v1/user", { method: "PUT", token: s.access_token, body: JSON.stringify({ password }) });
  await call("/rest/v1/rpc/mark_password_changed", { method: "POST", token: s.access_token, body: "{}" });
}
