import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { useUser } from "@/components/context/UserContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import api from "@/api/axiosConfig";
import { toast } from "sonner";
import AuthLeftContent from "./AuthLeftContent";

const Login = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);  
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter email or password");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/login", { email, password });
      const { token, refreshToken } = response.data.data;
      const userData = response.data.data.user;

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", token);
      localStorage.setItem("auth", "true");
      localStorage.setItem("refreshToken", refreshToken);

      setUser(userData);
      toast.success("Login success!");
      navigate("/dashboard");
    } catch (error: any) {
      console.error("Login request error:", error);
      const message =
        error?.response?.data?.message ||
        "Login failed. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex overflow-hidden">
      <main className="flex flex-1 min-h-screen">
        <AuthLeftContent />

        <section className="flex-1 flex flex-col justify-center items-center px-lg bg-surface relative">
          <div className="w-full max-w-[440px]">
            <div className="mb-xl">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">
                Welcome back
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Please enter your details to sign in.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-md">
              {/* Email Field */}
              <div className="space-y-[4px]">
                <Label
                  htmlFor="email"
                  className="font-label-md text-label-md text-on-surface-variant uppercase"
                >
                  Email Address
                </Label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3 text-outline/70 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all focus:bg-white"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-[4px]">
                <div className="flex justify-between items-center">
                  <Label
                    htmlFor="password"
                    className="font-label-md text-label-md text-on-surface-variant uppercase"
                  >
                    Password
                  </Label>
                  <a
                    className="font-label-md text-label-md text-primary hover:underline"
                    href="#"
                  >
                    Forgot password?
                  </a>
                </div>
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

              {/* Remember Me */}
              <div className="flex items-center space-x-sm">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer accent-primary"
                />
                <Label
                  htmlFor="remember"
                  className="font-body-sm text-body-sm text-on-surface-variant cursor-pointer select-none"
                >
                  Remember me for 30 days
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
                    Logging in...
                  </>
                ) : (
                  "Log In"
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
                  Or continue with
                </span>
              </div>
            </div>

            {/* Social Logins */}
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
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z"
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
                    <path d="M17.05 20.28c-.96.95-2.04 1.44-3.23 1.44-1.2 0-2.18-.43-3.28-1.44-1.12-1.02-2.16-1.53-3.32-1.53-1.16 0-2.2.51-3.32 1.53-1.1 1.01-2.08 1.44-3.28 1.44-1.19 0-2.27-.49-3.23-1.44C6.44 19.34 6 18.26 6 17.07c0-1.19.44-2.27 1.39-3.23 1.01-1.12 1.53-2.16 1.53-3.32 0-1.16-.51-2.2-1.53-3.32-.95-.96-1.39-2.04-1.39-3.23 0-1.19.44-2.27 1.39-3.23.96-.95 2.04-1.44 3.23-1.44 1.2 0 2.18.43 3.28 1.44 1.12 1.02 2.16 1.53 3.32 1.53 1.16 0 2.2-.51 3.32-1.53 1.1-1.01 2.08-1.44 3.28-1.44 1.19 0 2.27.49 3.23 1.44.95.96 1.44 2.04 1.44 3.23 0 1.19-.49 2.27-1.44 3.23-1.02 1.12-1.53 2.16-1.53 3.32 0 1.16.51 2.2 1.53 3.32.95.96 1.44 2.04 1.44 3.23 0 1.19-.49 2.27-1.44 3.23z"></path>
                  </svg>
                </div>
                <span className="font-body-sm text-body-sm font-semibold">
                  Apple
                </span>
              </button>
            </div>

            {/* Footer Text */}
            <p className="mt-xl text-center font-body-sm text-body-sm text-on-surface-variant">
              Don't have an account?{" "}
              <Link
                className="text-primary font-bold hover:underline"
                to="/register"
              >
                Sign up for free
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
                Terms
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Login;
