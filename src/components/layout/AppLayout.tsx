// ফাইল: src/components/layout/AppLayout.tsx

import { Outlet, Link } from "react-router-dom";
// ✅ এখানে সঠিক পাথ (../../) বসানো হয়েছে
import { NotificationContainer } from "../../features/notifications/components/NotificationContainer";

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Food App</h1>
        <nav className="space-x-4">
          <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/menu" className="text-gray-700 hover:text-blue-600 transition-colors">Menu</Link>
          <Link to="/cart" className="text-gray-700 hover:text-blue-600 transition-colors">Cart</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner px-6 py-4 text-center">
        <p className="text-sm text-gray-500">
          © 2026 Food App. All rights reserved.
        </p>
      </footer>

      {/* Notifications */}
      <NotificationContainer />
    </div>
  );
};

export default AppLayout;