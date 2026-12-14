import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { useAuth } from "../hooks/useAuth";

const container = {
  hidden: { opacity: 0, y: 40, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 16,
      staggerChildren: 0.1,
      delayChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

const fieldClass =
  "w-full rounded-xl border border-white/15 px-4 py-3.5 text-sm outline-none transition";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/dashboard";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await login(formData);

      navigate(from, { replace: true });
    } catch (error) {
      console.error("Login failed:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05060f] px-4">
      {/* Animated background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] animate-blob rounded-full bg-indigo-600/35 blur-3xl" />
        <div
          className="absolute -right-40 top-1/3 h-[28rem] w-[28rem] animate-blob rounded-full bg-fuchsia-600/30 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="absolute -bottom-40 left-1/4 h-[28rem] w-[28rem] animate-blob rounded-full bg-cyan-500/25 blur-3xl"
          style={{ animationDelay: "-9s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Floating particles */}
        {[...Array(14)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/50"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.9, 0.2],
            }}
            transition={{
              duration: 4 + (i % 5),
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Card */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="glass relative z-10 w-full max-w-md rounded-3xl p-8 sm:p-10"
      >
        {/* Glow ring */}
        <div className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/40 via-transparent to-fuchsia-500/40 blur-sm" />

        <motion.div variants={item} className="mb-8 text-center">
          <div className="animate-float mb-3 text-5xl">⚡</div>

          <h1 className="text-gradient text-3xl font-extrabold tracking-tight">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Sign in to Workflow Automation
          </p>
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0, x: 0 }}
              animate={{
                opacity: 1,
                height: "auto",
                x: [0, -8, 8, -6, 6, 0],
              }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 overflow-hidden rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-5">
          <motion.div variants={item}>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className={fieldClass}
            />
          </motion.div>

          <motion.div variants={item}>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className={`${fieldClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-lg opacity-70 transition hover:opacity-100"
                aria-label="Toggle password visibility"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </motion.div>

          <motion.div variants={item}>
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.03 }}
              whileTap={{ scale: loading ? 1 : 0.96 }}
              className="btn-glow relative w-full overflow-hidden rounded-xl px-6 py-3.5 text-base font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8,
                      ease: "linear",
                    }}
                    className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white"
                  />
                  Signing in...
                </span>
              ) : (
                "Login"
              )}
            </motion.button>
          </motion.div>
        </form>

        <motion.p
          variants={item}
          className="mt-7 text-center text-sm text-slate-400"
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-fuchsia-400 transition hover:text-fuchsia-300"
          >
            Register
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;