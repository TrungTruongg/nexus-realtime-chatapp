import { useGoogleLogin } from "@react-oauth/google";
import { Button } from "../ui/button";
import { useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import api from "@/api/axiosConfig";

const SocialLogin = () => {
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();
  const navigate = useNavigate();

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
    <div className="grid grid-cols-2 gap-md">
      <Button
        size="lg"
        onClick={() => handleGoogleLogin()}
        className="flex items-center justify-center space-x-sm py-6 px-md bg-surface-container border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors group cursor-pointer"
      >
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
          {loading ? "Loading..." : "Google"}
        </span>
      </Button>
      <Button
        size="lg"
        className="flex items-center justify-center space-x-sm py-6 px-md bg-black text-white rounded-lg hover:bg-black/90 transition-colors active:scale-[0.98] cursor-pointer"
      >
        <div className="w-5 h-5 flex items-center justify-center">
          <svg
            className="w-full h-full"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.05 20.28c-.96.95-2.04 1.44-3.23 1.44-1.2 0-2.18-.43-3.28-1.44-1.12-1.02-2.16-1.53-3.32-1.53-1.16 0-2.2.51-3.32 1.53-1.1 1.01-2.08 1.44-3.28 1.44-1.19 0-2.27-.49-3.23-1.44C6.44 19.34 6 18.26 6 17.07c0-1.19.44-2.27 1.39-3.23 1.01-1.12 1.53-2.16 1.53-3.32 0-1.16-.51-2.2-1.53-3.32-.95-.96-1.39-2.04-1.39-3.23 0-1.19.44-2.27 1.39-3.23.96-.95 2.04-1.44 3.23-1.44 1.2 0 2.18.43 3.28 1.44 1.12 1.02 2.16 1.53 3.32 1.53 1.16 0 2.2-.51 3.32-1.53 1.1-1.01 2.08-1.44 3.28-1.44 1.19 0 2.27.49 3.23 1.44.95.96 1.44 2.04 1.44 3.23 0 1.19-.49 2.27-1.44 3.23-1.02 1.12-1.53 2.16-1.53 3.32 0 1.16.51 2.2 1.53 3.32.95.96 1.44 2.04 1.44 3.23 0 1.19-.49 2.27-1.44 3.23z"></path>
          </svg>
        </div>
        <span className="font-body-sm text-body-sm font-semibold">Apple</span>
      </Button>
    </div>
  );
};

export default SocialLogin;
