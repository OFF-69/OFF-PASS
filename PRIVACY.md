# Privacy and safe demonstration

SecureCheck is designed for classroom demonstration with fictional sample passwords only.

- The application has no backend and makes no outbound network requests.
- Password input is processed in the current page only.
- The form handler prevents navigation or submission to a remote endpoint.
- The code does not print the password or analysis input to the console.
- The page Content Security Policy blocks outbound connections using `connect-src 'none'`.
- No browser storage or cookies are used.

SecureCheck is not a password vault, breach checker, cryptographic password audit, or guarantee of password security. Do not enter real credentials.