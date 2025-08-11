import axiosInstance from './axiosInstance';

export const loginUser = async ({ email, password }) => {
    const response = await axiosInstance.post(`/login?email=${email}&password=${password}`);
    return response.data;
  };