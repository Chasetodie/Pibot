export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('pibot_token');

  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(token && { Authorization: `Bearer ${token}` })
    }
  });

  const tokenNuevo = res.headers.get('X-Refreshed-Token');
  if (tokenNuevo) localStorage.setItem('pibot_token', tokenNuevo);

  return res;
}