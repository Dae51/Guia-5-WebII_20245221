
import { useEffect } from 'react';

import { useAuthStore } from '../store/authStore';

import { useTaskStore } from '../store/taskStore';

import { subscribeToTasks } from '../services/taskService';

 
export const useTasks = () => {
  const user = useAuthStore((state) => state.user);
  const { setTasks, setLoading, setError } = useTaskStore();

  useEffect(() => {
    if (!user) return;

    setLoading(true);

     const unsubscribe = subscribeToTasks(
      user.uid,
      (tasks) => {
        setTasks(tasks);
      },
      (error) => {
        setError(error.message);
      }
    );

     return () => {
      unsubscribe();
    };
  }, [user, setTasks, setLoading, setError]);
};
