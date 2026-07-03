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
import SocialLogin from "./SocialLogin";
import { useGoogleLogin } from "@react-oauth/google";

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
        error?.response?.data?.message || "Login failed. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);

        const googleUserRes = await fetch(
          `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenResponse.access_token}`,
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          },
        );

        const googleUser = await googleUserRes.json();

        const response = await api.post("/auth/google", {
          email: googleUser.email,
          name: googleUser.name,
          picture: googleUser.picture,
          given_name: googleUser.given_name,
          family_name: googleUser.family_name,
        });

        if (response.data.success) {
          const { token, refreshToken } = response.data.data;
          const userData = response.data.data.user;

          localStorage.setItem("token", token);
          localStorage.setItem("auth", "true");
          localStorage.setItem("user", JSON.stringify(userData));
          localStorage.setItem("refreshToken", refreshToken);

          setUser(userData);
          navigate("/dashboard", { replace: true });
        }
      } catch (error: any) {
        console.error("Google login error:", error);
      } finally {
        setLoading(false);
      }
    },
    onError: (error) => {
      console.error("Google OAuth error:", error);
    },
  });

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex overflow-hidden">
      <main className="flex flex-1 min-h-screen">
        <AuthLeftContent />

        <section className="flex-1 flex flex-col justify-center items-center px-lg bg-surface relative">
          <div className="w-full max-w-110">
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
              <div className="space-y-1">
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
                    className="pl-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all "
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <Label
                    htmlFor="password"
                    className="font-label-md text-label-md text-on-surface-variant uppercase"
                  >
                    Password
                  </Label>
                  <a tabIndex={-1} href="#" className="font-label-md text-label-md text-primary hover:underline cursor-pointer">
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
                    className="pl-10 pr-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all"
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

            <SocialLogin onGoogleLogin={handleGoogleLogin} />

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
              © {new Date().getFullYear()} NexusChat Inc. •{" "}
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

export default Login;
