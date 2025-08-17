import axios from "axios";
import { data } from "react-router-dom";

const API_URL = "https://foodiesapi-grvs.onrender.com/api";

export const registerUser = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/register`, data);
    return response;// return just the data, not full response
  } catch (error) {
    // Return a clean error message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    } else {
      throw new Error("Registration failed. Please try again.");
    }
  }
};

export const login= async (data)=>{
  try {
    const response = await axios.post(`${API_URL}/login`, data);
    return response;// return just the data, not full response
  } catch (error) {
    // Return a clean error message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    } else {
      throw new Error("Login failed. Please try again.");
    }
  }
};
