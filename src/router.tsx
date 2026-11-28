import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "./layouts/RootLayout";
import BioSectionsPage from "./pages/BioSectionsPage";
import EventsPage from "./pages/EventsPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import ErrorPage from "./pages/ErrorPage";
import AudiosPage from "./pages/AudiosPage";
import VideoPage from "./pages/VideosPage";
import ImagesPage from "./pages/ImagesPage";
import DashboardPage from "./pages/DashboardPage";
import ContactsPage from "./pages/ContactsPage";
import SocialsPage from "./pages/SocialsPage";
import MessagePage from "./pages/MessagesPage";
import SubscriptionPage from "./pages/SubscriptionPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "videos", element: <VideoPage /> },
      {
        path: "audio",
        element: <AudiosPage />,
      },
      { path: "images", element: <ImagesPage /> },
      {
        path: "bio",
        element: <BioSectionsPage />,
        children: [{ index: true, element: <BioSectionsPage /> }],
      },
      {
        path: "events",
        element: <EventsPage />,
        children: [{ index: true, element: <EventsPage /> }],
      },
      { path: "contacts", element: <ContactsPage /> },
      { path: "socials", element: <SocialsPage /> },
      { path: "messages", element: <MessagePage /> },
      { path: "subscriptions", element: <SubscriptionPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    path: "login",
    element: <LoginPage />,
  },
]);
