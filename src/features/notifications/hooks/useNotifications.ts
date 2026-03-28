import { useAppDispatch } from '../../../app/hooks';
import { addNotification, clearNotifications } from '../notificationSlice';
import type { NotificationType, AppNotification } from '../types';

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useNotifications = () => {
  const dispatch = useAppDispatch();

  // Advanced Notify function with options object
  const notify = (
    type: NotificationType, 
    message: string, 
    options?: Partial<Omit<AppNotification, 'id' | 'type' | 'message'>>
  ) => {
    dispatch(
      addNotification({
        id: generateId(),
        type,
        message,
        duration: 4000,
        ...options, // Title, position, duration override করতে পারবে
      })
    );
  };

  return {
    success: (msg: string, opts?: any) => notify('success', msg, opts),
    error: (msg: string, opts?: any) => notify('error', msg, opts),
    info: (msg: string, opts?: any) => notify('info', msg, opts),
    warning: (msg: string, opts?: any) => notify('warning', msg, opts),
    clearAll: () => dispatch(clearNotifications()),
  };
};