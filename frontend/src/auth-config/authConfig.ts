import type { TAuthConfig } from "react-oauth2-code-pkce";

export const authConfig: TAuthConfig = {
  clientId: "oauth2-pkce-client",
  authorizationEndpoint:
    "http://localhost:8181/realms/fitness-oauth2/protocol/openid-connect/auth",
  tokenEndpoint:
    "http://localhost:8181/realms/fitness-oauth2/protocol/openid-connect/token",
  logoutEndpoint:
    "http://localhost:8181/realms/fitness-oauth2/protocol/openid-connect/logout",
  logoutRedirect: "http://localhost:3000/",
  redirectUri: "http://localhost:3000/dashboard",
  scope: "openid profile email",
  autoLogin: false,
  onRefreshTokenExpire: (event) => event.logIn(),
};