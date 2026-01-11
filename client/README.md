# **AgroDesk (Frontend)**

AgroDesk is the frontend part of the farm management application. It provides the **user interface** for farmers and admins to interact with farm data, dashboards, authentication, and analytics.

It communicates with the backend API (AgroTrack) via Axios for data operations.

---

## **Tech Stack**

* **React 18+**: Main library for building the UI.
* **Vite**: For fast development and bundling.
* **React Router v6**: Handles routing and navigation, including protected routes.
* **Tailwind CSS**: Utility-first CSS framework for styling.
* **Framer Motion**: Animations for smooth UI transitions and floating effects.
* **Axios**: For HTTP requests to the backend API.

---

## **Core Features**

1. **Authentication Pages**

   * Landing page with login/register tabs.
   * Shows success/error messages.
   * Stores JWT token and username in `localStorage`.
   * Redirects authenticated users automatically to `/dashboard`.

2. **Protected Routes**

   * Only authenticated users can access `/dashboard` and other internal pages.
   * Unauthenticated users are redirected to the landing page.

3. **Dynamic Navbar**

   * Shows user initials if no profile picture is available.
   * Displays username and role (e.g., Admin).
   * Includes a search bar and responsive menu for mobile.

4. **Dashboard**

   * Displays farm analytics: crops, livestock, poultry, schedules, and productivity metrics.
   * Interactive and visually engaging.
   * Uses Framer Motion for smooth UI animations.

5. **Error Pages**

   * Dynamic 404/500 pages.
   * Friendly messages and a “Go Home” button.
   * Styled to match the app theme.

6. **Animated Background**

   * Floating icons like 🌱, 💧, 🌾 for a lively interface.
   * Shapes and gradients to match the farm theme.

7. **Responsive Layout**

   * Works on desktop, tablet, and mobile devices.
   * Sidebar toggle and flexible layouts.

---

## **Folder Structure (Frontend)**

```
frontend/
├─ src/
│  ├─ components/        # Reusable components (Navbar, Search, ProtectedRoute, etc.)
│  ├─ layouts/           # Layouts (MainLayout with sidebar & navbar)
│  ├─ pages/             # Pages (Dashboard, LandingPage, ErrorPage)
│  ├─ api/               # Axios instance for backend requests
│  └─ index.jsx           # App entry point, router setup
├─ public/               # Static assets like images, favicon
└─ index.css             # TailwindCSS global styles
```

---

## **Routing Flow**

* `/` → Landing page (login/register)

  * If the user is authenticated → redirect to `/dashboard`.
* `/dashboard` → Protected dashboard page

  * Only accessible with a valid token.
* Invalid routes → Dynamic error page (`ErrorPage.jsx`).

---

## **Environment Variables**

Frontend uses **Vite environment variables**:

```
VITE_API_BASE_URL=http://localhost:4000/api
```

* Used by Axios to connect to the backend.
* Makes it easy to switch between local development and production servers.

---

## **Summary**

The frontend (AgroDesk) is:

* **Responsive & interactive**: Works well on all devices.
* **Secure**: Uses JWT token for protected routes.
* **Dynamic**: Redirects authenticated users, shows dynamic avatars and dashboards.
* **Beautiful & modern**: Tailwind + Framer Motion for a polished UI.