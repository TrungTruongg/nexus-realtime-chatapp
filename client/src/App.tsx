import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Setting from "./components/Setting";
import MainLayout from "./layouts/MainLayout";
import Message from "./components/Message";
import ContactLayout from "./components/contact/ContactLayout";
import { UserProvider } from "./components/context/UserContext";
import { SocketProvider } from "./components/context/SocketContext";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "./components/ui/sonner";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Discover from "./components/discover/Discover";
import { ThemeProvider } from "next-themes";
import "./App.css";

function App() {
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <UserProvider>
          <SocketProvider>
            <BrowserRouter>
              <Toaster richColors position="top-center" />
              <Routes>
                <Route element={<MainLayout />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/messages" element={<Message />} />
                  <Route path="/messages/:contactId" element={<Message />} />
                  <Route path="/contacts" element={<ContactLayout />} />
                  <Route path="/discovers" element={<Discover />} />
                  <Route path="/settings" element={<Setting />} />
                </Route>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Routes>
            </BrowserRouter>
          </SocketProvider>
        </UserProvider>
      </GoogleOAuthProvider>
    </ThemeProvider>
  );
}

export default App;
