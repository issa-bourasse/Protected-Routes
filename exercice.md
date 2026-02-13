Here’s a solid exercise (not a full solution) to practice Login + Signup + Dashboard + Protected Routes in React + Vite using react-router-dom (no CSS).

Exercise: “Mini SaaS Auth + Dashboard”
Goal

Build a small app with:

/login + /signup

a protected /dashboard

a protected /settings

redirect logic (if not logged in → go login, after login → go back)

You will NOT use a real backend. You’ll simulate auth using localStorage + an AuthContext.

Requirements
1) Routes

Create these pages:

Public:

/ → Home page (simple)

/login

/signup

Protected:

/dashboard

/settings

Fallback:

* → NotFound

2) Auth rules

A “user” is considered logged in if localStorage has a token (example: "token": "abc123").

Signup should:

validate fields (email format, password length >= 8, confirm password matches)

save the “user” to localStorage (ex: user: {email}) and set token

redirect to /dashboard

Login should:

validate email/password (compare with stored user)

set token

redirect to the page the user originally tried to open (using location.state.from)

Logout should:

remove token

redirect to /login

3) Protected Routes

Implement <ProtectedRoute /> that:

if not authenticated → Navigate("/login", { state: { from: location } })

else → render children or <Outlet />

Also implement <PublicOnlyRoute /> (bonus):

if authenticated and user goes to /login or /signup → redirect to /dashboard

4) Dashboard layout with nested routes

Use nested routing:

/dashboard has a layout + navbar with links:

/dashboard → Overview (default)

/dashboard/profile

/dashboard/billing

Use <Outlet /> inside DashboardLayout

5) Fake data + small logic (so it’s not too easy)

Inside Dashboard Overview:

show “Welcome, {email}”

show a list of “projects” stored in localStorage:

add project (name required)

delete project

persist in localStorage

6) Route guards behavior tests

You must be able to test these flows:

Open /dashboard in a fresh browser → redirects to /login

Login → returns to /dashboard

Logout → redirects to /login

If already logged in → /login redirects to /dashboard

Folder structure you should use

src/main.jsx

src/App.jsx

src/router.jsx

src/auth/AuthProvider.jsx

src/auth/useAuth.js

src/auth/ProtectedRoute.jsx

src/auth/PublicOnlyRoute.jsx (bonus)

src/pages/Home.jsx

src/pages/Login.jsx

src/pages/Signup.jsx

src/pages/NotFound.jsx

src/pages/dashboard/DashboardLayout.jsx

src/pages/dashboard/Overview.jsx

src/pages/dashboard/Profile.jsx

src/pages/dashboard/Billing.jsx

src/pages/Settings.jsx

Constraints

React + Vite

react-router-dom only (no next/router)

no CSS frameworks, no styling required

no axios, no backend

must use Context for auth state (not prop drilling)