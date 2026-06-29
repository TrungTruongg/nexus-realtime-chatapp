import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Camera, Edit2, UserRound } from "lucide-react";
import { useUser } from "./context/UserContext";
import api from "@/api/axiosConfig";
import { useState } from "react";
import { toast } from "sonner";

const Setting = () => {
  const { user, setUser } = useUser();
  const [fullname, setFullName] = useState(user?.fullName || "" );
  const [newAvatar, setNewAvatar] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAvatarChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setNewAvatar(reader.result as string);
    };
  };

  const handleUpdateProfile = async () => {
    try{
      const response = await api.put(`/users/update/${user?._id}` , {
        fullName: fullname.trim(),
        avatar: newAvatar || user?.avatar || '',
      })
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setUser(response.data.user);
      toast.success('Profile updated successfully!');
    } catch (error){
      console.log(error);
      toast.error('Failed to update profile!');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async () => {
    
  };
  return (
    <div className="h-full overflow-y-auto p-xl max-w-5xl mx-auto space-y-lg">
      <div>
        <h2 className="font-headline-lg text-headline-lg text-primary mb-xs">
          Settings
        </h2>
        <p className="text-on-surface-variant text-body-sm">
          Manage your profile, account security, and appearance preferences.
        </p>
      </div>
      {/* <!-- Premium Profile Section --> */}
      <section className="glass-panel rounded-xl p-xl flex flex-col md:flex-row gap-xl items-center md:items-start message-shadow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
        <div className="relative group shrink-0">
          <div className="w-32 h-32 rounded-full border-4 border-white dark:border-surface-variant shadow-lg overflow-hidden relative transition-transform duration-300 group-hover:scale-[1.02]">
            <Avatar className="w-full h-full object-cover border-0!">
              {user?.avatar ? (
                <AvatarImage src={newAvatar || user?.avatar} alt="avatar" />
              ) : (
                <div className="bg-[#f5f5f5] border-0 rounded-full w-full h-full flex items-center justify-center">
                  <UserRound />
                </div>
              )}
            </Avatar>
            <div onChange={handleAvatarChange} className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <Camera className="text-white" size={25} />
            </div>
          </div>
          <div className="absolute bottom-1 right-1 w-9 h-9 bg-primary rounded-full flex items-center justify-center border-2 border-white dark:border-surface-variant shadow-md cursor-pointer hover:bg-primary-container transition-colors">
            <Edit2 className="text-white" size={18} />
          </div>
        </div>
        <div className="flex-1 space-y-lg w-full">
          <div className="text-center md:text-left">
            <h3 className="font-headline-lg text-headline-lg text-on-surface">
              Profile Information
            </h3>
            <p className="text-on-surface-variant text-body-sm">
              Manage your public identity and status.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-outline uppercase ml-1">
                Full Name
              </label>
              <Input
                className="w-full h-12 px-md bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary text-body-md transition-shadow"
                type="text"
                value={fullname}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-outline uppercase ml-1">
                Status Message
              </label>
              <Input
                className="w-full h-12 px-md bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary text-body-md transition-shadow"
                type="text"
                defaultValue="Building the future of chat 🚀"
              />
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <Button onClick={handleUpdateProfile} className="bg-primary text-white px-xl py-sm rounded-xl font-title-md hover:bg-primary/90 transition-all cursor-pointer shadow-md shadow-primary/20">
              {loading ? 'Saving...' : 'Save Profile'} 
            </Button>
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        {/* <!-- Left Column: Security & Notifications --> */}
        <div className="md:col-span-7 space-y-lg">
          {/* <!-- Account Security Card List --> */}
          <section className="glass-panel rounded-xl p-lg message-shadow space-y-lg">
            <div className="flex items-center gap-sm">
              <span
                className="material-symbols-outlined text-primary"
                data-icon="security"
              >
                security
              </span>
              <h3 className="font-title-md text-title-md text-on-surface">
                Account Security
              </h3>
            </div>
            <div className="divide-y divide-white/10">
              <div className="py-md flex justify-between items-center group cursor-pointer">
                <div>
                  <p className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                    Email Address
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    alex.rivera@nexuschat.io
                  </p>
                </div>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
                  chevron_right
                </span>
              </div>
              <div className="py-md flex justify-between items-center group cursor-pointer">
                <div>
                  <p className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                    Password
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Last updated 3 months ago
                  </p>
                </div>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
                  chevron_right
                </span>
              </div>
              <div className="py-md flex justify-between items-center">
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Two-Factor Authentication
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Secure your account with 2FA
                  </p>
                </div>
                <div
                  className="relative inline-block w-12 h-6 rounded-full bg-primary transition-colors cursor-pointer toggle-switch"
                  data-state="on"
                >
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform translate-x-6"></div>
                </div>
              </div>
            </div>
          </section>
          {/* <!-- Notifications Settings --> */}
          <section className="glass-panel rounded-xl p-lg message-shadow space-y-lg">
            <div className="flex items-center gap-sm">
              <span
                className="material-symbols-outlined text-primary"
                data-icon="notifications"
              >
                notifications
              </span>
              <h3 className="font-title-md text-title-md text-on-surface">
                Notifications
              </h3>
            </div>
            <div className="space-y-base">
              <div className="flex items-center justify-between p-md rounded-xl bg-surface-container-low/50 hover:bg-surface-container-low transition-colors">
                <div>
                  <p className="font-body-md font-semibold text-on-surface">
                    Push Notifications
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Desktop and mobile alerts
                  </p>
                </div>
                <div
                  className="relative inline-block w-12 h-6 rounded-full bg-primary transition-colors cursor-pointer toggle-switch"
                  data-state="on"
                >
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform translate-x-6"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-md rounded-xl bg-surface-container-low/50 hover:bg-surface-container-low transition-colors">
                <div>
                  <p className="font-body-md font-semibold text-on-surface">
                    Message Previews
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Show content in banners
                  </p>
                </div>
                <div
                  className="relative inline-block w-12 h-6 rounded-full bg-primary transition-colors cursor-pointer toggle-switch"
                  data-state="on"
                >
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform translate-x-6"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-md rounded-xl bg-surface-container-low/50 hover:bg-surface-container-low transition-colors">
                <div>
                  <p className="font-body-md font-semibold text-on-surface">
                    Email Digests
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Weekly activity overview
                  </p>
                </div>
                <div
                  className="relative inline-block w-12 h-6 rounded-full bg-surface-container-high transition-colors cursor-pointer toggle-switch"
                  data-state="off"
                >
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform translate-x-0"></div>
                </div>
              </div>
            </div>
          </section>
        </div>
        {/* <!-- Right Column: Appearance & Actions --> */}
        <div className="md:col-span-5 space-y-lg">
          <section className="glass-panel rounded-xl p-lg message-shadow h-full flex flex-col">
            <div className="flex items-center gap-sm mb-lg">
              <span
                className="material-symbols-outlined text-primary"
                data-icon="palette"
              >
                palette
              </span>
              <h3 className="font-title-md text-title-md text-on-surface">
                Appearance
              </h3>
            </div>
            <div className="space-y-lg flex-1">
              <div className="space-y-md">
                <p className="font-label-md text-label-md text-outline uppercase ml-1">
                  Interface Theme
                </p>
                <div className="grid grid-cols-2 gap-md">
                  <button
                    className="flex flex-col items-center gap-sm p-md rounded-xl border-2 border-primary bg-white dark:bg-surface-container shadow-sm ring-4 ring-primary/10 transition-all"
                    id="theme-light"
                  >
                    <div className="w-full h-16 rounded-lg bg-surface-container flex items-center justify-center border border-outline/10">
                      <span
                        className="material-symbols-outlined text-primary"
                        data-icon="light_mode"
                      >
                        light_mode
                      </span>
                    </div>
                    <span className="font-body-sm font-bold text-primary">
                      Light
                    </span>
                  </button>
                  <button
                    className="flex flex-col items-center gap-sm p-md rounded-xl border-2 border-transparent bg-surface-container-low hover:bg-surface-container-high transition-all"
                    id="theme-dark"
                  >
                    <div className="w-full h-16 rounded-lg bg-inverse-surface flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-white"
                        data-icon="dark_mode"
                      >
                        dark_mode
                      </span>
                    </div>
                    <span className="font-body-sm text-on-surface-variant">
                      Dark
                    </span>
                  </button>
                </div>
              </div>
              <div className="space-y-md">
                <p className="font-label-md text-label-md text-outline uppercase ml-1">
                  Brand Accent
                </p>
                <div className="flex flex-wrap gap-md">
                  <div className="w-9 h-9 rounded-full bg-primary border-4 border-white dark:border-surface-variant shadow-md cursor-pointer ring-2 ring-primary transition-transform hover:scale-110"></div>
                  <div className="w-9 h-9 rounded-full bg-secondary border-2 border-white dark:border-surface-variant shadow-sm cursor-pointer opacity-80 hover:opacity-100 transition-all hover:scale-110"></div>
                  <div className="w-9 h-9 rounded-full bg-tertiary border-2 border-white dark:border-surface-variant shadow-sm cursor-pointer opacity-80 hover:opacity-100 transition-all hover:scale-110"></div>
                  <div className="w-9 h-9 rounded-full bg-error border-2 border-white dark:border-surface-variant shadow-sm cursor-pointer opacity-80 hover:opacity-100 transition-all hover:scale-110"></div>
                  <div className="w-9 h-9 rounded-full bg-[#00ccf9] border-2 border-white dark:border-surface-variant shadow-sm cursor-pointer opacity-80 hover:opacity-100 transition-all hover:scale-110"></div>
                </div>
              </div>
              <div className="pt-lg border-t border-white/20 space-y-base">
                <div className="flex items-center justify-between py-xs">
                  <p className="font-body-md text-on-surface">Compact Mode</p>
                  <div
                    className="relative inline-block w-12 h-6 rounded-full bg-surface-container-high transition-colors cursor-pointer toggle-switch"
                    data-state="off"
                  >
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between py-xs">
                  <p className="font-body-md text-on-surface">Reduced Motion</p>
                  <div
                    className="relative inline-block w-12 h-6 rounded-full bg-surface-container-high transition-colors cursor-pointer toggle-switch"
                    data-state="off"
                  >
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="destructive"
              className="w-full mt-xl flex items-center justify-center gap-md py-md px-lg rounded-xl text-error font-bold border-2 border-error/20 hover:bg-error/10 transition-all cursor-pointer active:scale-95 group"
            >
              <span
                className="material-symbols-outlined group-hover:rotate-12 transition-transform"
                data-icon="logout"
              >
                logout
              </span>
              Logout Account
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Setting;
