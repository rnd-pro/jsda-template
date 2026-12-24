export const ACCESS_COOKIE = 'access_token';

/** @param {String} token An empty string removes the cookie */
export function setAccessCookie(token) {
  document.cookie = `${ACCESS_COOKIE}=${encodeURIComponent(token)}; path=/; SameSite=Lax${token ? '' : '; max-age=0'}`;
}

/** @returns {Boolean} */
export function hasAccessCookie() {
  return document.cookie.split('; ').some((cookie) => cookie.startsWith(ACCESS_COOKIE + '='));
}
