import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});


export async function registerUser({email, password,username}) {
  try {
    const response = await api.post("http://localhost:3000/api/auth/register", { username,email, password });
    return response.data;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error.response.data;  
  }
}
export async function loginUser({email, password}) {
  try {
    const response = await api.post("http://localhost:3000/api/auth/login", { email, password });
    return response.data;
  }
  catch (error) {
    console.error("Error logging in user:", error);
    throw error.response.data;  
  }
}

export async function logoutUser() {
  try {
    const response = await api.post("http://localhost:3000/api/auth/logout");
    return response.data;
  } catch (error) {
    console.error("Error logging out user:", error);
    throw error.response.data;  
  }
}

export async function getMe() {
  try {
    const response = await api.get("http://localhost:3000/api/auth/get-me");
    return response.data;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error.response.data;  
  }
}