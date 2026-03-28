import { useDispatch, useSelector } from 'react-redux';
// TypedUseSelectorHook-এর আগে 'type' যোগ করা হয়েছে
import type { TypedUseSelectorHook } from 'react-redux'; 
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;