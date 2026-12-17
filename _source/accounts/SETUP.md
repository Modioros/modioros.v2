# Turn on sign-in

The code is finished and tested against stand-in servers. It has never run against the real Auth0 or Apple. Until `config.mjs` is filled in, the site shows no sign-in buttons.

## 1. Auth0 (free plan)

1. Make an account at auth0.com with a personal email. Never use a work Okta account.
2. Make an Application of type **Single Page Application**.
   - Allowed Callback URLs: `https://modioros.com/me/`
   - Allowed Web Origins: `https://modioros.com`
3. Make an API with the identifier `https://modioros.com/accounts` and RS256 signing. Allow the application to use it.
4. Copy the **Domain** and **Client ID**. Both are public. Never copy the Client Secret anywhere.

## 2. The ways to sign in

- **Google:** make your own OAuth client in Google Cloud and paste it into Auth0's Google connection.
- **Apple:** needs a paid Apple Developer Program membership. Make an App ID and a Services ID, turn on Sign in with Apple, and make a key. Use `https://YOUR-AUTH0-DOMAIN/login/callback` as the return URL. Paste the Services ID, Team ID, Key ID and key into Auth0's Apple connection. The key is a secret, so it goes only into Auth0.
- **Okta:** for a school or company that already uses Okta. Their admin sets up the connection with you. Name it `okta`.

Remove any line from `ways` in `config.mjs` that isn't ready.

## 3. The accounts service (free Cloudflare plan)

1. Make a D1 database and run `schema.sql` in it.
2. Deploy `worker.mjs` with the database bound as `DB` and these settings: `ISSUER` (the Auth0 address with a slash at the end), `AUDIENCE` (`https://modioros.com/accounts`) and `ORIGIN` (`https://modioros.com`).
3. Add a rate limit.

## 4. Switch it on

1. Fill in `config.mjs`, run `node _source/write.mjs .` and run `python3 _source/accounts/test/test.py`.
2. Decide the rules for learners under 18 before launch.
3. Tell the security watch about the new sign-in address.
4. Try every button on a real phone before telling anyone.

## Known gap

Delete my account erases everything in our database. The sign-in record at Auth0 has to be removed in the Auth0 dashboard.
