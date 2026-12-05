# Login and Signup with Role-Based Menu

> Issue #9: Login button

## Summary
- Implement user login and signup pages with form validation
- Add three dummy accounts stored in a text file for initial testing
- Create role-based navigation that shows only appropriate sections per user role
- Redirect users to their respective dashboard after successful login

## Context
The Airport Driver Queue System currently has placeholder pages for User, Driver, and Admin sections but lacks authentication and role-based access control. Navigation always shows all three menu items regardless of login state. This job adds login/signup functionality, stores dummy credentials, and implements menu visibility rules so users only see sections they have access to.

Key files and components:
- `src/pages/LoginPage.jsx` - new login form
- `src/pages/SignupPage.jsx` - new signup form with required fields
- `src/data/users.txt` - file storing dummy and newly created user credentials
- `src/components/Layout.jsx` - updated to conditionally render navigation based on auth state and role
- `src/routes/index.jsx` - updated to include `/login` and `/signup` routes
- Authentication logic will use React Context (`src/context/AuthContext.jsx`) for state management

## Requirements
1. Create `/login` route with username/password form that authenticates against users in `src/data/users.txt`
2. Create `/signup` route with fields: first name, last name, username, password, email (no verification)
3. Store all user credentials (dummy + new signups) in `src/data/users.txt` in plain text format: `username,password,role,first_name,last_name,email`
4. Implement authentication state management using React Context with login/logout functions
5. After successful login, redirect users to their role-specific dashboard (`/user` for user role, `/driver` for driver role, `/admin` for admin role)
6. Update `Layout.jsx` navigation to show only menu items matching the authenticated user's role
7. Add protected route logic to prevent unauthenticated access to user/driver/admin pages (redirect to login)
8. Add unit tests for authentication logic and integration tests for login/signup flow
9. Update `AGENTS.md` to document new authentication flow and role-based navigation

## Acceptance criteria
1. Login functionality
   - Run `npm test` and verify login form displays at `/login`
   - Enter username `Aadmin1` and password `123456`, submit, and verify redirect to `/user`
   - Verify navigation shows only "User" menu item
   - Repeat for driver (`Aadmin2` → `/driver`, only "Driver" menu) and admin (`Aadmin3` → `/admin`, only "Admin" menu)
   - Verify unauthenticated user accessing `/user`, `/driver`, or `/admin` is redirected to `/login`

2. Signup functionality
   - Navigate to `/signup` and verify form with required fields displays
   - Fill all fields and submit; verify success message appears
   - Verify new account appears in `src/data/users.txt`
   - Use new credentials to log in successfully and access appropriate section

3. Role-based menu visibility
   - After login as user, verify "Driver" and "Admin" links are hidden in navigation
   - After login as admin, verify "User" and "Driver" links are hidden
   - After logout, verify all three menu items are visible again

4. Session management
   - Verify browser refresh maintains login state
   - Verify manual logout clears authentication and redirects to `/login`

5. Error handling
   - Submit login with invalid credentials shows error message
   - Submit signup with duplicate username shows validation error
   - Submit forms with missing required fields shows inline validation

## Out of scope
- Real authentication backend or JWT implementation (use in-memory authentication only)
- Password hashing or security features beyond plain text storage
- Email verification or account recovery
- Integration with existing admin login page (separate AdminLoginPage remains for future admin-specific auth)
- Styling beyond minimal functional layout
- Mobile responsive design enhancements
- Internationalization or accessibility improvements

## Assumptions
- Authentication will be implemented using React Context for state management, as no existing auth pattern exists in the codebase
- User roles will be stored as strings (`user`, `driver`, `admin`) in the credentials file
- Navigation changes will use existing Layout component structure with conditional rendering
- Tests will be added to existing test suite; if no test file exists, create `src/__tests__/auth.test.jsx`
- The three dummy accounts will be pre-populated in `users.txt` with the exact credentials from the issue description
