import React, { useEffect } from "react";
import { useNavigate, useRoutes, useLocation } from "react-router-dom";

// Pages
import Dashboard from "./components/dashboard/Dashboard";
import Profile from "./components/user/Profile";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import CreateRepo from "./components/repo/CreateRepo";
import DeleteRepo from "./components/repo/DeleteRepo";
import EditRepo from "./components/repo/EditRepo";
import RepoDetails from "./components/repo/RepoDetails";
import RepoList from "./components/repo/RepoList";

// Components
import Navbar from "./components/user/Navbar";

// Auth Context
import { useAuth } from "./authContext";

const ProjectRoutes = () => {
  const { currentUser, setCurrentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const userIdFromStorage = localStorage.getItem("userId");

    if (userIdFromStorage && !currentUser) {
      setCurrentUser(userIdFromStorage);
    }

    if (
      !userIdFromStorage &&
      !["/auth", "/signup"].includes(location.pathname)
    ) {
      navigate("/auth");
    }

    if (userIdFromStorage && location.pathname === "/auth") {
      navigate("/");
    }
  }, [currentUser, navigate, setCurrentUser, location.pathname]);

  const element = useRoutes([
    {
      path: "/",
      element: <Dashboard />,
    },
    {
      path: "/auth",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/profile",
      element: <Profile />,
    },
    {
      path: "/create-repository",
      element: <CreateRepo />,
    },
    {
      path: "/repository/:id/delete",
      element: <DeleteRepo />,
    },
    {
      path: "/repository/:id/edit",
      element: <EditRepo />,
    },
    {
      path: "/repository/:id",
      element: <RepoDetails />,
    },
    {
      path: "/repositories",
      element: <RepoList />,
    },
  ]);

  const showNavbar = !["/auth", "/signup"].includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}
      {element}
    </>
  );
};

export default ProjectRoutes;
