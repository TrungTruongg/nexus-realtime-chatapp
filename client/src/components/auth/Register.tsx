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
import SocialLogin from "./SocialLogin";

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
          <div className="w-full max-w-110">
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
              <div className="space-y-1">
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
                    className="pl-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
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
                    className="pl-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password & Confirm Password side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                {/* Password */}
                <div className="space-y-1">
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

                {/* Confirm Password */}
                <div className="space-y-1">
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
                      className="pl-10 pr-10 h-11 bg-surface-container-low border border-outline-variant focus-visible:ring-primary/20 text-on-surface transition-all"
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
                <Input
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

           <SocialLogin />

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

export default Register;
