# Bug Reports

## Bug Report: Login Page Refresh Issue

### Bug ID
BUG-001

### Summary
After entering valid credentials and clicking "Login," the page refreshes without logging the user in.

### Steps to Reproduce
1. Navigate to the login page (/login)
2. Enter valid username and password
3. Click the "Login" button
4. Observe the behavior

### Expected Result
User should be authenticated and redirected to the home page (/home) with session established.

### Actual Result
The login page refreshes, and the user remains on the login page without being logged in.

### Severity
High

### Priority
High

### Environment
- Frontend: Next.js
- Backend: Django with Simple JWT
- Browser: Chrome (latest version)

### Additional Notes
- The issue may be related to the authentication flow between NextAuth and Django's token endpoint.
- Check if the token is being properly returned and stored in the session.
- Verify that the redirect after successful authentication is working correctly.
