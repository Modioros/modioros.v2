// Sign-in settings. Everything here is public, so never put a secret in this file.
// While issuer, client or api is empty, the site shows no sign-in buttons.
export const ACCOUNTS = {
  issuer: '',   // Auth0 address with a slash at the end, like https://modioros.us.auth0.com/
  client: '',   // Client ID of the Auth0 "Single Page Application"
  api: '',      // Address of the accounts service in worker.mjs, no slash at the end
  audience: 'https://modioros.com/accounts',  // Identifier of the API made in Auth0
  // [Auth0 connection name, what the button says]. Remove a line to hide that button.
  ways: [['apple', 'Apple'], ['google-oauth2', 'Google'], ['okta', 'school or work (Okta)']],
};
