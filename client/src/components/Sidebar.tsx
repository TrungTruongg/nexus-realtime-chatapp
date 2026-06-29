import { cn } from "@/lib/utils";
import {
  Home,
  MessageSquareTextIcon,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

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
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const handleNavigate = (path: string) => {
    navigate(path);
  };
  return (
    <nav className="bg-surface/70 backdrop-blur-xl h-screen w-70 fixed left-0 top-0 border-r border-white/20 shadow-md flex flex-col py-lg z-50">
      <div className="px-md mb-xl">
        <h1 className="font-display-lg text-display-lg text-primary">Nexus</h1>
      </div>
      <div className="flex-1 space-y-xs">
        {/* <!-- User Profile Section --> */}
        <div className="px-md mb-md flex items-center gap-sm">
          <div className="relative">
            <img
              className="w-12 h-12 rounded-full object-cover"
              data-alt="A professional studio portrait of a modern tech professional with a warm smile. The individual is wearing a minimalist dark blazer over a white t-shirt. The background is a clean, out-of-focus modern office space with soft daylight and hints of electric blue interior accents, matching a professional high-end SaaS corporate aesthetic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgC-tDZMPsu1Nwb8uXfWPeIUd6UB7Cjp9WojUy9UD3aLOVaD1Vaf1-VjrCePtw1TM2QuQHzFoU4-F5GfscundPPh0lt9IdlFr4WqRr8Jj3sDAUhqdjmjKXTW52aXFPrdFZPRerMnZsXvQZueu5VlQ4PgWFXzr8UXYOqfSw3ATxxHq8TwT7jRMF_7gvnm7veafDVKGvwcQfAh4bXJID7FUcZuGwpM0vAh8ZwX0J2kjgH9qFMCj-LB7rCDAP4UOGOIl9XtPh1uyR"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full active-user-indicator"></span>
          </div>
          <div>
            <p className="font-title-md text-title-md text-on-surface">
              Alex Rivera
            </p>
            <p className="font-label-md text-label-md text-primary">
              Active Now
            </p>
          </div>
        </div>
        {/* <!-- Nav Links --> */}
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
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-auto px-md">
        <a
          className="flex items-center gap-md py-sm text-on-surface-variant font-medium hover:bg-surface-container-high transition-colors"
          href="#"
        >
          <span className="material-symbols-outlined">help</span>
          <span>Help</span>
        </a>
      </div>
    </nav>
  );
};

export default Sidebar;
