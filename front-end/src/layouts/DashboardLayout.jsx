import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";

const DashboardLayout = () => {
  const location = useLocation();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05060f] text-slate-100">
      {/* Animated background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 animate-blob rounded-full bg-indigo-600/30 blur-3xl" />
        <div
          className="absolute -right-32 top-1/4 h-96 w-96 animate-blob rounded-full bg-fuchsia-600/25 blur-3xl"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="absolute -bottom-32 left-1/3 h-96 w-96 animate-blob rounded-full bg-cyan-500/20 blur-3xl"
          style={{ animationDelay: "-8s" }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />

        <div className="flex">
          <Sidebar />

          <main className="min-h-[calc(100vh-80px)] flex-1 p-6 md:p-8">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;