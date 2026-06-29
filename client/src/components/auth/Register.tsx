import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  User,
  ShieldCheck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import api from "@/api/axiosConfig";
import { toast } from "sonner";
import AuthLeftContent from "./AuthLeftContent";

const Register = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      toast.error("Please enter all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Confirm password does not match.");
      return;
    }

    if (!agreed) {
      toast.error("You must agree to the terms of service and privacy policy.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/register", { fullName, email, password });
      toast.success("Sign up successfully! Please login.");
      navigate("/login");
    } catch (error: any) {
      console.error("Register request error:", error);
      const message =
        error?.response?.data?.message || "Sign up failed. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex overflow-hidden">
      <main className="flex flex-1 min-h-screen">
        <AuthLeftContent />

        <section className="flex-1 flex flex-col justify-center items-center px-lg bg-surface relative overflow-y-auto py-xl">
          <div className="w-full max-w-[440px]">
            {/* Mobile Brand Header */}
            <div className="lg:hidden flex items-center gap-sm mb-lg">
              <span className="font-headline-lg text-headline-lg text-primary font-black">
                NexusChat
              </span>
            </div>

            <div className="mb-xl">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">
                Sign up for free
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Get started with NexusChat community today
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-md">
              {/* Full Name */}
              <div className="space-y-[4px]">
                <Label
                  htmlFor="full-name"
                  className="font-label-md text-label-md text-on-surface-variant uppercase"
                >
                  Full name
                </Label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 text-outline/70 w-4 h-4" />
                  <Input
                    id="full-name"
                    type="text"
                    placeholder="Nguyễn Văn A"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all focus:bg-white"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-[4px]">
                <Label
                  htmlFor="email"
                  className="font-label-md text-label-md text-on-surface-variant uppercase"
                >
                  Email address
                </Label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3 text-outline/70 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@nexuschat.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all focus:bg-white"
                    required
                  />
                </div>
              </div>

              {/* Password & Confirm Password side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                {/* Password */}
                <div className="space-y-[4px]">
                  <Label
                    htmlFor="password"
                    className="font-label-md text-label-md text-on-surface-variant uppercase"
                  >
                    Password
                  </Label>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-3 text-outline/70 w-4 h-4" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all focus:bg-white"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 text-outline hover:text-primary transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-[4px]">
                  <Label
                    htmlFor="confirm-password"
                    className="font-label-md text-label-md text-on-surface-variant uppercase"
                  >
                    Confirm
                  </Label>
                  <div className="relative flex items-center">
                    <ShieldCheck className="absolute left-3 text-outline/70 w-4 h-4" />
                    <Input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 pr-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all focus:bg-white"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 text-outline hover:text-primary transition-colors cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start gap-sm space-x-sm px-1">
                <input
                  id="terms"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer accent-primary"
                />
                <Label
                  htmlFor="terms"
                  className="font-body-sm text-body-sm text-on-surface-variant cursor-pointer select-none"
                >
                  I agree with{" "}
                  <a
                    className="text-primary font-bold hover:underline"
                    href="#"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    className="text-primary font-bold hover:underline"
                    href="#"
                  >
                    Privacy Policy
                  </a>{" "}
                  of NexusChat.
                </Label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-primary text-white hover:bg-primary/95 active:scale-[0.98] transition-all shadow-md shadow-primary/20 font-semibold cursor-pointer rounded-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Creating account...
                  </>
                ) : (
                  "Create account"
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-xl">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-outline-variant"></span>
              </div>
              <div className="relative flex justify-center text-label-md uppercase">
                <span className="bg-surface px-md text-on-surface-variant font-medium">
                  Or sign up with
                </span>
              </div>
            </div>

            {/* Social Sign-Up */}
            <div className="grid grid-cols-2 gap-md">
              <button className="flex items-center justify-center space-x-sm py-md px-md bg-white border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors group cursor-pointer">
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    ></path>
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    ></path>
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                      fill="#FBBC05"
                    ></path>
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    ></path>
                  </svg>
                </div>
                <span className="font-body-sm text-body-sm font-semibold text-on-surface">
                  Google
                </span>
              </button>
              <button className="flex items-center justify-center space-x-sm py-md px-md bg-black text-white rounded-lg hover:bg-black/90 transition-colors active:scale-[0.98] cursor-pointer">
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg
                    className="w-full h-full"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                </div>
                <span className="font-body-sm text-body-sm font-semibold">
                  Apple
                </span>
              </button>
            </div>

            {/* Footer Text */}
            <p className="mt-xl text-center font-body-sm text-body-sm text-on-surface-variant">
              Already have account?{" "}
              <Link
                className="text-primary font-bold hover:underline"
                to="/login"
              >
                Login now
              </Link>
            </p>
          </div>

          {/* Footer Small Print */}
          <div className="absolute bottom-md text-center">
            <p className="font-label-md text-label-md text-outline/60">
              © 2026 NexusChat Inc. •{" "}
              <a className="hover:text-primary" href="#">
                Privacy Policy
              </a>{" "}
              •{" "}
              <a className="hover:text-primary" href="#">
                Terms of Service
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Register;
