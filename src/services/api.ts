import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

/* ================= UPLOAD FILE ================= */
export const uploadFile = async (file: File) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(`${BASE_URL}/candidate/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    throw error;
  }
};

/* ================= CREATE CANDIDATE ================= */
export const createCandidate = async (data: any) => {
  try {
    const response = await axios.post(`${BASE_URL}/candidate`, data);
    return response.data;
  } catch (error) {
    console.error("API ERROR:", error);
    throw error;
  }
};