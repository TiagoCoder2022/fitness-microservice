import type { TAuthConfig } from "react-oauth2-code-pkce";

export const authConfig: TAuthConfig = {
  clientId: 'oauth2-pkce-client',
  authorizationEndpoint: 'http://localhost:8181/realms/fitness-oauth2/protocol/openid-connect/auth',
  tokenEndpoint: 'http://localhost:8181/realms/fitness-oauth2/protocol/openid-connect/token',
  redirectUri: 'http://localhost:3000/dashboard',
  scope: 'openid profile email',
  autoLogin: false, // você tem tela de login própria
  onRefreshTokenExpire: (event) => event.logIn(),
}