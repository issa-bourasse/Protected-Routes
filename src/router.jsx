import React from "react";
import { createBrowserRouter } from "react-router";
import App from "./App.jsx";
import { AuthProvider } from "./auth/AuthProvider.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";


import Settings from "./pages/Settings.jsx";
import NotFound from "./pages/NotFound.jsx";


import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import PublicOnlyRoute from "./auth/PublicRoute.jsx";

import DashboardLayout from "./components/DashboardLayout.jsx";
import Overview from "./pages/Overview.jsx";
import Profile from "./pages/Profile.jsx";
import Billing from "./pages/Billing.jsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: (
            <AuthProvider>
                <App />
            </AuthProvider>
        ),
        errorElement: <NotFound />,
        children: [
            {index: true, element: <Home />},
            {path:"login",
                element:(
                    <PublicOnlyRoute>
                        <Login />
                    </PublicOnlyRoute>
)},
{
    path:"register",
    element:(
        <PublicOnlyRoute>
            <Register />
        </PublicOnlyRoute>
    )
},
{
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Overview /> },
          { path: "profile", element: <Profile /> },
          { path: "billing", element: <Billing /> }
        ]
      },
      { path: "/settings", element: <Settings /> }
    ]
  },

        ]
    }
])