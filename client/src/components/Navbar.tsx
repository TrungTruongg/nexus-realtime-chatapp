import {
  Bell,
  HelpCircle,
  LogOut,
  Search,
  User,
  UserRound,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useUser } from "./context/UserContext";
import { Avatar, AvatarImage } from "./ui/avatar";
import { useNavigate } from "react-router-dom";
import api from "@/api/axiosConfig";
import { useState } from "react";
import NotificationPanel from "./notification/NotificationPanel";

const Navbar = ({ onOpenSidebar }: { onOpenSidebar: () => void }) => {
  const { user, setUser } = useUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(false);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout", {
        email: user?.email,
        is_active: false,
      });

      localStorage.removeItem("auth");
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      setUser(null);
      navigate("/");
    } catch (error) {
      console.error("Error when logging out:", error);
    }
  };

  const handleOpenNotification = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setHasNotification(false);
  };
  
  return (
    <header className="w-full bg-white/70 dark:bg-surface-container/70 backdrop-blur-xl border-b border-white/20 dark:border-outline-variant/20 shadow-sm flex flex-col gap-sm px-md py-sm sm:px-lg lg:h-16 lg:flex-row lg:justify-between lg:items-center lg:px-xl lg:py-0 z-40 shrink-0">
      <div className="flex min-w-0 items-center gap-sm w-full lg:w-auto lg:flex-1">
        <button
          className="lg:hidden p-2 rounded-full hover:bg-surface-container-high bg-transparent border border-outline-variant/10"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="min-w-0 flex-1 relative">
          <Search className="absolute left-sm top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
          <input
            className="w-full pl-xl pr-md py-sm bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 placeholder:text-outline font-body-sm text-body-sm"
            placeholder="Search conversations..."
            type="text"
          />
        </div>
      </div>
      <div className="flex w-full items-center justify-end gap-sm sm:gap-md lg:w-auto">
        <Button onClick={handleOpenNotification} className="hover:bg-transparent! bg-transparent border-none rounded-full relative shrink-0">
          <Bell />
          {hasNotification && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
          )}
        </Button>
        <Button className="hover:bg-transparent! bg-transparent border-none rounded-full relative shrink-0">
          <HelpCircle />
        </Button> 
        <div className="hidden h-8 w-px bg-outline-variant/30 mx-xs sm:block"></div>
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <button className="flex max-w-48 items-center gap-sm p-xs pr-sm sm:pr-md hover:bg-surface-container-high rounded-full">
                <Avatar className="h-7 w-7 border-0!">
                  {user?.avatar ? (
                    <AvatarImage src={user?.avatar} alt="avatar" />
                  ) : (
                    <div className="border-0 rounded-full w-full h-full flex items-center justify-center">
                      <UserRound size={16} />
                    </div>
                  )}
                </Avatar>
                <span className="hidden truncate text-sm sm:inline">{user.fullName}</span>
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="bg-white border-0 rounded-none shadow-md p-0 min-w-35"
            >
              <DropdownMenuItem
                className="px-5 py-3 text-sm text-zinc-700 hover:bg-[#fafafa] cursor-pointer rounded-none"
                onClick={() => navigate("/settings")}
              >
                <User />
                My Account
              </DropdownMenuItem>

              <DropdownMenuItem
                className="px-5 py-3 text-sm text-zinc-700 hover:bg-[#fafafa] cursor-pointer rounded-none"
                onClick={handleLogout}
              >
                <LogOut />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            className="p-md hover:bg-surface-container-high bg-transparent border-none rounded-full relative"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        )}
      </div>

      <NotificationPanel open={open} onClose={handleClose} />
    </header>
  );
};

export default Navbar;
