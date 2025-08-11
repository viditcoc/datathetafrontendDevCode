
import { create } from 'zustand';


const isCacheFresh = (timestamp) => {
  const oneDay = 24 * 60 * 60 * 1000; 
  return Date.now() - timestamp < oneDay;
};

export const useUsersStore = create((set) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async (force = false) => {
    set({ loading: true, error: null });
    try {
      if (!force) {
      const cachedData = localStorage.getItem('users');
      if (cachedData) {
        const { data, timestamp } = JSON.parse(cachedData);
        if (isCacheFresh(timestamp)) {
          set({ users: data, loading: false });
          return;
        }
      }
    }

      
      
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'User-Agent': 'PostmanRuntime/7.42.0',
          'ngrok-skip-browser-warning': 'true',
        },
        mode: 'cors',
        credentials: 'omit',
      });

      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();

      
      set({ users: data, loading: false });

      
      localStorage.setItem(
        'users',
        JSON.stringify({ data, timestamp: Date.now() })
      );
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));