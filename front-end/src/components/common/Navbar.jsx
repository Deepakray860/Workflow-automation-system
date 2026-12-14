import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const displayName = user?.name || user?.email || "";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="glass sticky top-0 z-50 flex h-16 items-center justify-between border-x-0 border-t-0 px-6"
    >
      {/* Logo */}
      <motion.div
        onClick={() => navigate("/dashboard")}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="flex cursor-pointer items-center gap-2"
      >
        <span className="animate-float text-2xl">⚡</span>
        <span className="text-gradient text-xl font-extrabold tracking-tight">
          Workflow Automation
        </span>
      </motion.div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {user && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white shadow-lg shadow-indigo-500/40">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <span className="hidden text-sm font-medium text-slate-200 sm:block">
              {displayName}
            </span>
          </motion.div>
        )}

        <motion.button
          type="button"
          onClick={handleLogout}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="rounded-lg bg-gradient-to-r from-rose-500 to-red-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition hover:shadow-rose-500/60"
        >
          Logout
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;