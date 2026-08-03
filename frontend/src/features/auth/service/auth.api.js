import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

export const register = async ({ username, email, password }) => {
  try {
    const response = await api.post("/register", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const login = async ({ email, password }) => {
  try {
    const response = api.post("/login", {
      email,
      password,
    });
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const logout = async () => {
  try {
    const response = await api.get("/logout");
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const getMe = async () => {
  try {
    const response = await api.get("/getMe");
    return response.config.data;
  } catch (err) {
    console.log(err);
  }
};
