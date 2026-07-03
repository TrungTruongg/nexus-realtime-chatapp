import { cn } from "@/lib/utils";
import {
  Home,
  MessageSquareTextIcon,
  Settings,
  Users,
  Compass,
  X,
  type LucideIcon,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Avatar, AvatarImage } from "./ui/avatar";
import { useUser } from "./context/UserContext";
import { useSocketContext } from "./context/SocketContext";
import { formatLastLogin } from "@/components/utils/helper";

const MENU_ITEMS: Array<{
  label: string;
  path: string;
  icon: LucideIcon;
}> = [
  {
    label: "Home",
    path: "/dashboard",
    icon: Home,
  },
  {
    label: "Messages",
    path: "/messages",
    icon: MessageSquareTextIcon,
  },
  {
    label: "Contacts",
    path: "/contacts",
    icon: Users,
  },
  {
    label: "Discovers",
    path: "/discovers",
    icon: Compass,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

const Sidebar = ({
  isOpen,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { onlineUsers } = useSocketContext();
  const location = useLocation();

  const isUserOnline = user?._id ? onlineUsers.includes(user._id) : false;

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose?.();
  };

  return (
    <nav
      className={cn(
        "bg-surface/95 backdrop-blur-xl h-dvh border-r border-white/20 shadow-md flex flex-col py-lg z-50 overflow-y-auto",
        "fixed left-0 top-0 lg:static lg:flex lg:shrink-0",
        "transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        "w-[min(20rem,85vw)] lg:w-70 lg:max-w-none",
      )}
    >
      <div className="lg:hidden px-md pb-md flex items-center justify-between border-b border-white/20">
        <div>
          <h1 className="font-display-lg text-display-lg text-primary">
            Nexus
          </h1>
        </div>
        <button
          className="p-2 rounded-full bg-surface-container-high hover:bg-surface-container transition-colors"
          onClick={onClose}
        >
          <X />
        </button>
      </div>
      <div className="hidden lg:block px-md mb-xl">
        <h1 className="font-display-lg text-display-lg text-primary">Nexus</h1>
      </div>
      <div className="flex-1 space-y-xs">
        {/* User Profile Section */}
        <div className="px-md mb-md sm:py-md lg:py-xs flex items-center gap-sm">
          <div className="relative">
            <Avatar className="w-10 h-10 border-0!">
              {user?.avatar ? (
                <AvatarImage src={user.avatar} alt="avatar" />
              ) : (
                <div className="border-0 rounded-full w-full h-full flex items-center justify-center">
                  <span className="font-bold text-on-surface">
                    {user?.fullName?.[0]}
                  </span>
                </div>
              )}
            </Avatar>
            <span
              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full active-user-indicator ${
                isUserOnline ? "bg-green-500" : "bg-gray-400"
              }`}
            ></span>
          </div>
          <div className="min-w-0">
            <p className="font-title-md text-title-md text-on-surface">
              {user?.fullName}
            </p>
            <p className="font-label-md text-label-md text-primary">
              {isUserOnline ? "Active now" : formatLastLogin(user?.lastLogin)}
            </p>
          </div>
        </div>
        {/* Nav Links */}
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            location.pathname === item.path ||
            location.pathname.startsWith(`${item.path}/`);

          return (
            <div
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              className={cn(
                "flex items-center gap-md px-md py-sm transition-colors cursor-pointer",
                isActive
                  ? "border-l-4 border-primary text-primary font-bold bg-primary/10"
                  : "text-on-surface-variant font-medium hover:bg-surface-container-high active:scale-95 duration-150",
              )}
            >
              <Icon />
              <span className="truncate">{item.label}</span>
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default Sidebar;
