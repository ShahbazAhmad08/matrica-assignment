import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/submissions",
});

export const submitForm = async (formData) => {
  const { data } = await API.post("/", formData);
  return data;
};
