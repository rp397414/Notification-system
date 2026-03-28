import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useAppDispatch } from '../../../app/hooks';
import { removeNotification } from '../notificationSlice';
import type { AppNotification } from '../types';

interface Props {
  notification: AppNotification;
}

const theme = {
  success: { border: 'border-green-500', icon: <CheckCircle className="text-green-500 w-6 h-6" />, bar: 'bg-green-500' },
  error: { border: 'border-red-500', icon: <AlertCircle className="text-red-500 w-6 h-6" />, bar: 'bg-red-500' },
  info: { border: 'border-blue-500', icon: <Info className="text-blue-500 w-6 h-6" />, bar: 'bg-blue-500' },
  warning: { border: 'border-yellow-500', icon: <AlertTriangle className="text-yellow-500 w-6 h-6" />, bar: 'bg-yellow-500' },
};

export const NotificationItem = ({ notification }: Props) => {
  const dispatch = useAppDispatch();
  const { id, type, title, message, duration = 4000 } = notification;
  const currentTheme = theme[type];

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => dispatch(removeNotification(id)), duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, dispatch]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      whileHover={{ scale: 1.02 }}
      drag="x"
      dragConstraints={{ left: 0, right: 300 }}
      // Fixed the unused variable warning here using "_"
      onDragEnd={(_, { offset, velocity }) => {
        if (offset.x > 100 || velocity.x > 500) dispatch(removeNotification(id));
      }}
      className="relative flex flex-col w-80 mb-3 shadow-lg rounded-xl overflow-hidden pointer-events-auto bg-white border border-gray-100 ring-1 ring-black/5"
      role="alert"
    >
      <div className="flex items-start p-4 gap-3">
        <div className="flex-shrink-0 mt-0.5">{currentTheme.icon}</div>
        
        <div className="flex-1">
          {title && <h3 className="text-sm font-bold text-gray-900">{title}</h3>}
          <p className={`text-sm text-gray-600 ${title ? 'mt-1' : ''}`}>{message}</p>
        </div>

        <button
          onClick={() => dispatch(removeNotification(id))}
          className="flex-shrink-0 text-gray-400 hover:text-gray-700 transition-colors focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {duration > 0 && (
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: duration / 1000, ease: 'linear' }}
          className={`h-1 ${currentTheme.bar}`}
        />
      )}
    </motion.div>
  );
};