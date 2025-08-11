import { create } from 'zustand';
 
 

export const useEquipmentListOnly = create((set) => ({
  equipmentsList: [],
  loading: false,
  error: null,

  fetchEquipmentsList: async (force = false) => {
 
    let url = `${import.meta.env.VITE_API_BASE_URL}/equipment_list`

    set({ loading: true, error: null });
    try {
      const response = await fetch(`${url}`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'User-Agent': 'PostmanRuntime/7.42.0',
          'ngrok-skip-browser-warning': 'true',
        },

        mode: 'cors',
        credentials: 'omit',
      });

      if (!response.ok) throw new Error('Failed to fetch equipmentsList');
      const data = await response.json();

      set({ equipmentsList: data, loading: false });

     
    } catch (error) {
      set({ error: error.message, loading: false });
      console.error(error)
    }
  },
}));