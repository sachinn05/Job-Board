import axios from "axios";

const API_KEY = "18eeb40e54msh411f455cc1512d7p12e6c8jsn5957247819ba";
const BASE_URL = "https://jsearch.p.rapidapi.com";

const headers = {
  "x-rapidapi-key": API_KEY,
  "x-rapidapi-host": "jsearch.p.rapidapi.com",
};

export const searchJobs = async (query, page = 1) => {
  const response = await axios.get(`${BASE_URL}/search`, {
    headers,
    params: {
      query: query,
      page: page,
      num_pages: 1,
      country: "in",
    },
  });
  return response.data.data;
};

export const getJobDetails = async (jobId) => {
  const response = await axios.get(`${BASE_URL}/job-details`, {
    headers,
    params: { job_id: jobId },
  });
  return response.data.data[0];
};
