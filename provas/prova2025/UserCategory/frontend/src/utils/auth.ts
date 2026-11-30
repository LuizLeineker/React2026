const TOKEN_KEY = '@SistemaComentarios:token';
const USER_EMAIL_KEY = '@SistemaComentarios:email';

export const saveToken = (token: string, email?: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
  if (email) {
    localStorage.setItem(USER_EMAIL_KEY, email);
  }
};

export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const getUserEmail = (): string | null => {
  return localStorage.getItem(USER_EMAIL_KEY);
};

export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_EMAIL_KEY);
};

export const isAuthenticated = (): boolean => {
  return Boolean(getToken());
};
