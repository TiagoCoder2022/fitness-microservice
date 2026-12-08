export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// ATENÇÃO: endpoint assumido. Ajuste para o seu backend.
export async function registerUser(payload: RegisterPayload): Promise<void> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? 'Could not create account.');
  }
}