import { useNotifications } from '../../features/notifications/hooks/useNotifications';

export const Navbar = () => {
  const notify = useNotifications();

  return (
    <nav className="p-4 bg-gray-800 text-white flex gap-4">
      <h2>App Navbar</h2>
      <button onClick={() => notify.success('Successfully saved data!')} className="bg-green-600 px-3 py-1 rounded">
        Trigger Success
      </button>
      <button onClick={() => notify.error('Failed to load data!')} className="bg-red-600 px-3 py-1 rounded">
        Trigger Error
      </button>
      <button onClick={() => notify.clearAll()} className="bg-gray-600 px-3 py-1 rounded">
        Clear All
      </button>
    </nav>
  );
};