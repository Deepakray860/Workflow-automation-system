import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const links = [
  { name: "Dashboard", path: "/dashboard", icon: "📊" },
  { name: "Create Workflow", path: "/workflows/create", icon: "✨" },
];

const Sidebar = () => {
  return (
    <motion.aside
      initial={{ x: -280, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 110, damping: 18, delay: 0.15 }}
      className="glass hidden min-h-[calc(100vh-4rem)] w-64 shrink-0 border-y-0 border-l-0 p-4 md:block"
    >
      <div className="mb-6 px-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          Menu
        </h2>
      </div>

      <nav className="space-y-2">
        {links.map((link, index) => (
          <motion.div
            key={link.path}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + index * 0.1 }}
          >
            <NavLink to={link.path}>
              {({ isActive }) => (
                <motion.div
                  whileHover={{ x: 6 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow-lg shadow-indigo-500/40"
                    />
                  )}

                  <span className="text-lg">{link.icon}</span>
                  <span>{link.name}</span>
                </motion.div>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;