import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarImage } from "./ui/avatar";
import {
  Camera,
  ChevronRight,
  Edit2,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  Moon,
  Palette,
  ShieldCog,
  Sun,
} from "lucide-react";
import { useUser } from "./context/UserContext";
import api from "@/api/axiosConfig";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";

const Setting = () => {
  const { user, setUser } = useUser();
  const { theme, setTheme } = useTheme();
  const activeTheme = theme === "dark" ? "dark" : "light";
  const [fullname, setFullName] = useState(user?.fullName || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [newAvatar, setNewAvatar] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const passwordStrength = useMemo(() => {
    const checks = [
      newPassword.length >= 8,
      /[a-z]/.test(newPassword),
      /[A-Z]/.test(newPassword),
      /\d/.test(newPassword),
      /[^A-Za-z0-9]/.test(newPassword),
    ];
    const score = checks.filter(Boolean).length;

    if (!newPassword) {
      return { score: 0, label: "Weak", color: "bg-outline-variant" };
    }

    if (score <= 2) {
      return { score, label: "Weak", color: "bg-error" };
    }

    if (score === 3) {
      return { score, label: "Fair", color: "bg-yellow-500" };
    }

    if (score === 4) {
      return { score, label: "Good", color: "bg-secondary" };
    }

    return { score, label: "Strong", color: "bg-green-500" };
  }, [newPassword]);

  const resetPasswordForm = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setVisiblePasswords({ current: false, next: false, confirm: false });
  };

  const handlePasswordDialogChange = (open: boolean) => {
    setPasswordDialogOpen(open);
    if (!open) resetPasswordForm();
  };

  // useEffect(() => {
  //   if (!user) return;
  //   setFullName(user.fullName || "");
  //   setPreviewUrl(user.avatar || null);
  // }, [user]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      toast.error("File size exceeds 1MB limit", { position: "top-center" });
      return;
    }
    setNewAvatar(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullname.trim());
      formData.append("bio", bio.trim());
      if (newAvatar) {
        formData.append("avatar", newAvatar);
      }

      const response = await api.put(`/users/update/${user?._id}`, formData);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setUser(response.data.user);

      toast.success("Profile updated successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to update profile!");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user?._id) {
      toast.error("Please log in again before changing password.");
      return;
    }

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Password confirmation does not match.");
      return;
    }

    setChangingPassword(true);
    try {
      const res = await api.put(`/users/${user._id}/password`, {
        currentPassword,
        newPassword,
      });

      toast.success(res.data?.message || "Password updated successfully!");
      handlePasswordDialogChange(false);
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to update password.",
      );
    } finally {
      setChangingPassword(false);
    }
  };

  const togglePasswordVisibility = (field: "current" | "next" | "confirm") => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="h-full overflow-y-auto p-md sm:p-lg lg:p-xl max-w-full mx-auto space-y-lg">
      <div>
        <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary mb-xs">
          Settings
        </h2>
        <p className="text-on-surface-variant text-body-sm">
          Manage your profile, account security, and appearance preferences.
        </p>
      </div>
      {/* Premium Profile Section */}
      <section className="glass-panel rounded-xl p-lg sm:p-xl flex flex-col md:flex-row gap-lg lg:gap-xl items-center md:items-start message-shadow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
        <div className="relative group shrink-0">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-32 h-32 rounded-full border-4 border-white dark:border-surface-variant shadow-lg overflow-hidden relative transition-transform duration-300 group-hover:scale-[1.02]"
          >
            <Avatar className="w-full h-full border-0!">
              {user?.avatar ? (
                <AvatarImage src={previewUrl || user?.avatar} alt="avatar" />
              ) : (
                <div className="border-0 rounded-full w-full h-full flex items-center justify-center">
                  <span className="font-bold text-on-surface">
                    {user?.fullName?.[0]}
                  </span>
                </div>
              )}
            </Avatar>
            <label
              htmlFor="avatar-upload"
              className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Camera className="text-white" size={25} />
            </label>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png"
            className="hidden"
            onChange={handleAvatarChange}
          />
          <label
            htmlFor="avatar-upload"
            className="absolute bottom-1 right-1 w-9 h-9 bg-primary rounded-full flex items-center justify-center border-2 border-white shadow-md cursor-pointer hover:bg-primary-container transition-colors"
          >
            <Edit2 className="text-white" size={18} />
          </label>
        </div>
        <div className="flex-1 space-y-lg w-full">
          <div className="text-center md:text-left">
            <h3 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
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
                Bio
              </label>
              <Input
                className="w-full h-12 px-md bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary text-body-md transition-shadow"
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <Button
              onClick={handleUpdateProfile}
              className="bg-primary text-white px-xl py-sm rounded-xl font-title-md hover:bg-primary/90 transition-all cursor-pointer shadow-md shadow-primary/20"
            >
              {loading ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        {/* Left Column: Security & Notifications */}
        <div className="md:col-span-7 space-y-lg">
          {/* Account Security Card List */}
          <section className="glass-panel rounded-xl p-lg message-shadow space-y-lg">
            <div className="flex items-center gap-sm">
              <ShieldCog className="text-primary" />
              <h3 className="font-title-md text-title-md text-on-surface">
                Account Security
              </h3>
            </div>
            <div className="divide-y divide-white/10">
              <div className="py-md flex justify-between items-center gap-md group cursor-pointer">
                <div className="min-w-0">
                  <p className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                    Email Address
                  </p>
                  <p className="text-body-sm text-on-surface-variant break-all">
                    {user?.email}
                  </p>
                </div>

                <ChevronRight className="text-outline group-hover:text-primary transition-colors" />
              </div>
              <div
                className="py-md flex justify-between items-center gap-md group cursor-pointer"
                role="button"
                tabIndex={0}
                onClick={() => setPasswordDialogOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPasswordDialogOpen(true);
                  }
                }}
              >
                <div className="min-w-0">
                  <p className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                    Password
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Last updated 3 months ago
                  </p>
                </div>
                <ChevronRight className="text-outline group-hover:text-primary transition-colors" />
              </div>
            </div>

            <Button
              variant="destructive"
              className="w-full mt-sm flex items-center justify-center gap-md py-md px-lg rounded-xl text-error font-bold border-2 border-error/20 hover:bg-error/10 transition-all cursor-pointer group"
            >
              <LogOut />
              Logout Account
            </Button>
          </section>
        </div>
        {/* Right Column: Appearance & Actions */}
        <div className="md:col-span-5 space-y-lg">
          <section className="glass-panel rounded-xl p-lg message-shadow h-full flex flex-col">
            <div className="flex items-center gap-sm mb-lg">
              <Palette className="text-primary" />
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
                    type="button"
                    onClick={() => setTheme("light")}
                    aria-pressed={activeTheme === "light"}
                    className={`flex flex-col items-center gap-sm p-md rounded-xl border-2 transition-all ${
                      activeTheme === "light"
                        ? "border-primary bg-white text-primary shadow-sm ring-4 ring-primary/10"
                        : "border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                    id="theme-light"
                  >
                    <div className="w-full h-16 rounded-lg bg-surface-container flex items-center justify-center border border-outline/10">
                      <Sun className="text-primary" size={20} />
                    </div>
                    <span className="font-body-sm font-bold">Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    aria-pressed={activeTheme === "dark"}
                    className={`flex flex-col items-center gap-sm p-md rounded-xl border-2 transition-all ${
                      activeTheme === "dark"
                        ? "border-primary bg-surface-container text-primary shadow-sm ring-4 ring-primary/10"
                        : "border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                    id="theme-dark"
                  >
                    <div className="w-full h-16 rounded-lg bg-inverse-surface flex items-center justify-center">
                      <Moon className="text-inverse-on-surface" size={20} />
                    </div>
                    <span className="font-body-sm font-bold">Dark</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Dialog
        open={passwordDialogOpen}
        onOpenChange={handlePasswordDialogChange}
      >
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <form onSubmit={handleChangePassword} className="space-y-xl">
            <DialogHeader>
              <DialogTitle>Change Password</DialogTitle>
              <DialogDescription>
                Enter your current password and the new password to update your
                account security.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-lg">
              <div className="space-y-xs">
                <Label
                  htmlFor="current-password"
                  className="font-label-md text-label-md uppercase text-on-surface-variant"
                >
                  Current password
                </Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    className="h-12 w-full rounded-xl border-none bg-surface-container px-md pr-12 text-body-md focus:ring-2 focus:ring-primary/20"
                    placeholder="••••••••"
                    type={visiblePasswords.current ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-outline transition-colors hover:text-primary"
                    onClick={() => togglePasswordVisibility("current")}
                    aria-label={
                      visiblePasswords.current
                        ? "Hide current password"
                        : "Show current password"
                    }
                  >
                    {visiblePasswords.current ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-xs">
                <Label
                  htmlFor="new-password"
                  className="font-label-md text-label-md uppercase text-on-surface-variant"
                >
                  New password
                </Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    className="h-12 w-full rounded-xl border-none bg-surface-container px-md pr-12 text-body-md focus:ring-2 focus:ring-primary/20"
                    placeholder="Mật khẩu ít nhất 8 ký tự"
                    type={visiblePasswords.next ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-outline transition-colors hover:text-primary"
                    onClick={() => togglePasswordVisibility("next")}
                    aria-label={
                      visiblePasswords.next
                        ? "Hide new password"
                        : "Show new password"
                    }
                  >
                    {visiblePasswords.next ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-sm px-1 pt-sm">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-outline-variant">
                    <div
                      className={`h-full transition-all duration-500 ${passwordStrength.color}`}
                      style={{
                        width: `${Math.max(passwordStrength.score, 1) * 20}%`,
                      }}
                    />
                  </div>
                  <p className="min-w-10 text-right text-[10px] font-bold text-on-surface-variant">
                    {passwordStrength.label}
                  </p>
                </div>
              </div>

              <div className="space-y-xs">
                <Label
                  htmlFor="confirm-password"
                  className="font-label-md text-label-md uppercase text-on-surface-variant"
                >
                  Confirm new password
                </Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    className="h-12 w-full rounded-xl border-none bg-surface-container px-md pr-12 text-body-md focus:ring-2 focus:ring-primary/20"
                    placeholder="Nhập lại mật khẩu mới"
                    type={visiblePasswords.confirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-outline transition-colors hover:text-primary"
                    onClick={() => togglePasswordVisibility("confirm")}
                    aria-label={
                      visiblePasswords.confirm
                        ? "Hide confirmed password"
                        : "Show confirmed password"
                    }
                  >
                    {visiblePasswords.confirm ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <DialogFooter className="pt-lg">
              <Button
                type="button"
                variant="ghost"
                className="flex-1 rounded-xl py-md font-bold text-on-surface-variant hover:bg-surface-container"
                onClick={() => handlePasswordDialogChange(false)}
                disabled={changingPassword}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 rounded-xl bg-primary py-md font-bold text-white shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-95"
                disabled={changingPassword}
              >
                {changingPassword && (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                Update password
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Setting;
