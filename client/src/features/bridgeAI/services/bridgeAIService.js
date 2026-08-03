import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

export const sendMessageToAI = async ({
  message,
  mode,
}) => {
  const response = await API.post("/bridge-ai/chat", {
    message,
    mode,
  });

  return response.data;
};