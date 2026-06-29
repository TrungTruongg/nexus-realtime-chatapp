import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Setting from "./components/Setting";
import MainLayout from "./layouts/MainLayout";
import Message from "./components/Message";
import Contact from "./components/Contact";
import { UserProvider } from "./components/context/UserContext";
import { Toaster } from "./components/ui/sonner";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Toaster richColors position="top-center" />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/messages" element={<Message />} />
            <Route path="/contacts" element={<Contact />} />
            <Route path="/settings" element={<Setting />} />
          </Route>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
