import axios from "axios";

export async function registerUser({email, password,username}) {
  try {
    const response = await axios.post("http://localhost:3000/api/auth/register", { username,email, password },{withCredentials:true});
    return response.data;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error.response.data;  
  }
}
export async function loginUser({email, password}) {
  try {
    const response = await axios.post("http://localhost:3000/api/auth/login", { email, password },{withCredentials:true});
    return response.data;
  }
  catch (error) {
    console.error("Error logging in user:", error);
    throw error.response.data;  
  }
}

export async function logoutUser() {
  try {
    const response = await axios.post("http://localhost:3000/api/auth/logout",{withCredentials:true});
    return response.data;
  } catch (error) {
    console.error("Error logging out user:", error);
    throw error.response.data;  
  }
}

export async function getMe() {
  try {
    const response = await axios.get("http://localhost:3000/api/auth/get-me", {withCredentials:true});
    return response.data;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error.response.data;  
  }
}