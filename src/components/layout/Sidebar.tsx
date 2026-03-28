import { Link, useLocation } from "react-router-dom";
import { Home, Coffee, ShoppingBag, Bell, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { useNotifications } from "../../features/notifications/hooks/useNotifications";

export const Sidebar = () => {
  const notify = useNotifications();
  const location = useLocation(); // To highlight the active link

  const navLinks = [
    { name: "Home", path: "/", icon: <Home className="w-5 h-5" /> },
    { name: "Menu", path: "/menu", icon: <Coffee className="w-5 h-5" /> },
    { name: "Cart", path: "/cart", icon: <ShoppingBag className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full shadow-sm">
      {/* Brand Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <Bell className="w-6 h-6" />
          <span>FoodApp Pro</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <p className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Overview
        </p>
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          );
        })}

        {/* --- Global Notification Test Section --- */}
        <div className="mt-10">
          <p className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Test Global Toasts
          </p>
          <div className="space-y-2">
            <button
              onClick={() => notify.success("Order placed successfully!")}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <CheckCircle className="w-4 h-4" /> Success
            </button>
            
            <button
              onClick={() => notify.error("Payment failed to process.", { title: "Error" })}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <AlertCircle className="w-4 h-4" /> Error
            </button>

            <button
              onClick={() => notify.warning("Low stock on selected items.", { title: "Warning" })}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-yellow-700 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors"
            >
              <AlertTriangle className="w-4 h-4" /> Warning
            </button>

            <button
              onClick={() => notify.info("New menu items available!")}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <Info className="w-4 h-4" /> Info
            </button>
          </div>
        </div>
      </nav>

      {/* User Profile / Bottom Section */}
      <div className="p-4 border-t border-gray-100">
        <button 
          onClick={() => notify.clearAll()}
          className="w-full py-2 text-sm text-gray-500 hover:text-gray-800 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Clear All Notifications
        </button>
      </div>
    </aside>
  );
};