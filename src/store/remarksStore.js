import { create } from 'zustand';
 


const isCacheFresh = (timestamp) => {
  const oneDay = 24 * 60 * 60 * 1000; 
  return Date.now() - timestamp < oneDay;
};


export const useRemarksStore = create((set) => ({
  remarks: [],
  loading: false,
  error: null,

  fetchRemarks: async (force = false) => {
    
    // const userType = localStorage.getItem("userType");

    let url = `${import.meta.env.VITE_API_BASE_URL}/remark_comment`;

    // if(userType!=1){
    //     const userId = JSON.parse(localStorage.getItem("user")).id;
    //     url = `${import.meta.env.VITE_API_BASE_URL}/remark_comment`;
    // }else{
    //     url = `${import.meta.env.VITE_API_BASE_URL}/equipment`

    // }

    set({ loading: true, error: null });
    try {
      if (!force) {
 
        const cachedData = localStorage.getItem('Remarks');
        if (cachedData) {
          const { data, timestamp } = JSON.parse(cachedData);
          if (isCacheFresh(timestamp)) {
            set({ remarks: data, loading: false });
            return;
          }
        }
      }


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

      if (!response.ok) throw new Error('Failed to fetch Remarks');
      const data = await response.json();

      set({ remarks: data, loading: false });

      localStorage.setItem(
        'Remarks',
        JSON.stringify({ data, timestamp: Date.now() })
      );
    } catch (error) {
      set({ error: error.message, loading: false });
      console.error(error)
    }
  },
}));