import axios from "axios";

export const uploadFile = (file) => {
  const fd = new FormData();
  fd.append("file", file);
  return axios.post("http://localhost:5000/upload", fd);
};

export const askQuery = (question) =>
  axios.post("http://localhost:5000/query", { question });