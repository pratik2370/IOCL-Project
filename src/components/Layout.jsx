import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;