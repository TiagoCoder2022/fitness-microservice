import React, { useContext, useEffect } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import { fadeUp } from "../components/auth/fadeUp";

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { logIn, token, loginInProgress } = useContext(AuthContext);

  useEffect(() => {
    if (!loginInProgress && token) {
      navigate("/dashboard", { replace: true });
    }
  }, [token, loginInProgress, navigate]);

  const loginWithGoogle = () => logIn(undefined, { kc_idp_hint: "google" });
  const loginWithEmail = () => logIn();
  const createAccount = () => logIn(undefined, { prompt: "create" });

  return (
    <AuthLayout
      title="Welcome to Aura"
      subtitle="Track your movement, elevate your mind."
    >
      <div className="flex w-full flex-col gap-4">
        <motion.button
          {...fadeUp(0.5)}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={loginWithGoogle}
          disabled={loginInProgress}
          className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-[20px] border border-white/60 bg-white/70 py-[17px] text-base font-semibold text-[#2B2D42] shadow-[0_8px_25px_rgba(0,0,0,0.06)] backdrop-blur-md disabled:cursor-not-allowed disabled:opacity-70"
        >
          <GoogleIcon />
          Continue with Google
        </motion.button>

        <motion.button
          {...fadeUp(0.6)}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={loginWithEmail}
          disabled={loginInProgress}
          className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-[20px] bg-gradient-to-br from-[#A0E8AF] to-[#89C2D9] py-[18px] text-base font-bold text-white shadow-[0_8px_25px_rgba(137,194,217,0.4)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Mail size={20} />
          {loginInProgress ? "Authenticating..." : "Sign in with email"}
        </motion.button>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        type="button"
        onClick={createAccount}
        disabled={loginInProgress}
        className="mt-6 cursor-pointer text-sm text-[#6C757D]"
      >
        New to Aura?{" "}
        <span className="font-semibold text-[#2B2D42]">Create account</span>
      </motion.button>
    </AuthLayout>
  );
};

export default Login;
