import {
  Bell,
  HelpCircle,
  LogIn,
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

const Navbar = () => {
  const { user, setUser } = useUser();
  const navigate = useNavigate();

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
  return (
    <header className="h-16 w-full bg-white/70 dark:bg-surface-container/70 backdrop-blur-xl border-b border-white/20 dark:border-outline-variant/20 shadow-sm flex justify-between items-center px-xl z-40 shrink-0">
      <div className="flex items-center relative">
        <Search className="absolute left-sm text-outline w-4 h-4" />
        <input
          className="w-full pl-xl pr-md py-sm bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 placeholder:text-outline font-body-sm text-body-sm"
          placeholder="Search conversations..."
          type="text"
        />
      </div>
      <div className="flex items-center gap-md">
        <Button className="p-md hover:bg-surface-container-high bg-transparent border-none rounded-full relative">
          <Bell />
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </Button>
        <Button className="p-md hover:bg-surface-container-high bg-transparent border-none rounded-full relative">
          <HelpCircle />
        </Button>
        <div className="h-8 w-px bg-outline-variant/30 mx-xs"></div>
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button className="flex items-center gap-sm p-xs pr-md hover:bg-surface-container-high rounded-full">
                <Avatar className="h-5 w-5 border-0!">
                  {user?.avatar ? (
                    <AvatarImage src={user?.avatar} alt="avatar" />
                  ) : (
                    <div className="bg-[#f5f5f5] border-0 rounded-full w-full h-full flex items-center justify-center">
                      <UserRound />
                    </div>
                  )}
                </Avatar>
                <span className="text-sm">{user.fullName}</span>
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
    </header>
  );
};

export default Navbar;
