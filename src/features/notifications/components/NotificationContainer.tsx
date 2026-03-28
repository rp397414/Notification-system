import { AnimatePresence } from 'framer-motion';
import { useAppSelector } from '../../../app/hooks';
import { NotificationItem } from './NotificationItem';

export const NotificationContainer = () => {
  const notifications = useAppSelector((state) => state.notifications.notifications);

  return (
    // z-[9999] নিশ্চিত করে যে এটি সবসময় Modal বা Navbar এর উপরে থাকবে
    <div 
      className="fixed top-4 right-4 z-[9999] flex flex-col pointer-events-none"
      aria-live="assertive"
    >
      <AnimatePresence>
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </AnimatePresence>
    </div>
  );
};