import Axios from 'axios';
import { getErrorMessage } from '../utils/apiError';

const baseURL = import.meta.env.VITE_BASE_URL;

const axiosInstance = Axios.create({
  baseURL,
  timeout: 15000,
});

// Request interceptor to include tokens in each request
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('accessToken');
    config.headers['Authorization'] = accessToken;
    return config;
  },
  (error) => Promise.reject(error)
);

// If the backend issued a refreshed token, persist it for the next request.
const syncRefreshedToken = (response) => {
  const receivedAccessToken = response.headers['authorization'];
  const storedAccessToken = localStorage.getItem('accessToken');
  if (receivedAccessToken && receivedAccessToken !== storedAccessToken) {
    localStorage.setItem('accessToken', receivedAccessToken);
  }
  return receivedAccessToken;
};

export const apiGet = async (url, params) => {
  try {
    const response = await axiosInstance.get(url, { params });
    const responsedata = response.data;
    responsedata.accessToken = syncRefreshedToken(response);
    return responsedata;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const apiPost = async (url, data) => {
  try {
    const response = await axiosInstance.post(url, data);
    const responsedata = response.data;
    responsedata.accessToken = syncRefreshedToken(response);
    return responsedata;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const apiPut = async (url, data) => {
  try {
    const response = await axiosInstance.put(url, data);
    const responsedata = response.data;
    responsedata.accessToken = syncRefreshedToken(response);
    return responsedata;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const apiDelete = async (url) => {
  try {
    const response = await axiosInstance.delete(url);
    const responsedata = response.data;
    responsedata.accessToken = syncRefreshedToken(response);
    return responsedata;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const apiPostWithFile = async (url, formData) => {
  try {
    const response = await axiosInstance.post(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    const responsedata = response.data;
    responsedata.accessToken = syncRefreshedToken(response);
    return responsedata;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export default axiosInstance;
