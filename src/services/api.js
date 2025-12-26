import axios from "axios";

const API_URL = "https://example.com/api"; // Replace with your backend URL

export const login = (data) => axios.post(`${API_URL}/Login`, data);
export const signup = (data) => axios.post(`${API_URL}/Signup`, data);
export const getProfile = () => axios.get(`${API_URL}/Profile`);
export const getEvents = () => axios.get(`${API_URL}/Events`);
export const createPost = (data) => axios.post(`${API_URL}/Posts`, data);
