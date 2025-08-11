import { useState } from 'react';

const useFetchUsers = () => {
  const [users, setusers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async (user = false) => {
    try {
      setLoading(true);
      setError(null);
      let url
      if(!user){
        url = `${import.meta.env.VITE_API_BASE_URL}/users`
      }else{
        url = `${import.meta.env.VITE_API_BASE_URL}/users/${user}`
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

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response:', text);
        throw new Error('Response is not JSON');
      }

      const data = await response.json();
      setusers(data);
      // if (user) {
      //   return data; // <-- return the single user object
      // } else {
      //   setusers(data);
      // }
    } catch (error) {
      console.error('Error fetching users:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  return { users, loading, error, fetchUsers };
};

export default useFetchUsers;