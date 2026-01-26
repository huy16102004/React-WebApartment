// import axios from "axios";
// import {
//   clearAllTokens,
//   getRefreshToken,
//   getToken,
//   setRefreshToken,
//   setToken,
// } from "@/lib/storage";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL,
//   headers: {
//     "Content-Type": "application/json",
//     "Time-Zone": Intl.DateTimeFormat().resolvedOptions().timeZone,
//   },
// });

// let isRefreshing = false;
// // eslint-disable-next-line @typescript-eslint/array-type
// let failedQueue: any[] = [];

// const processQueue = (error: any, token: string | null = null) => {
//   failedQueue.forEach((prom) => {
//     if (token) {
//       prom.resolve(token);
//     } else {
//       prom.reject(error);
//     }
//   });

//   failedQueue = [];
// };

// api.interceptors.request.use(
//   (config) => {
//     const token = getToken();
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//       config.headers["x-refresh-token"] = getRefreshToken();
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   },
// );

// api.interceptors.response.use(
//   (response) => {
//     if (response.headers["x-refresh-token"]) {
//       setRefreshToken(response.headers["x-refresh-token"]);
//     }
//     return response;
//   },
//   async (error) => {
//     const originalRequest = error.config;
//     const ignore = error.request.responseURL.includes("login");

//     if (error.response?.status === 401 && !originalRequest._retry && !ignore) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject });
//         })
//           .then((token) => {
//             originalRequest.headers.Authorization = `Bearer ${token}`;
//             return api(originalRequest);
//           })
//           .catch((err) => Promise.reject(err));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const refreshToken = getRefreshToken();
//         const response = await axios.post(
//           `${import.meta.env.VITE_API_URL}/Auth/refresh`,
//           {
//             refreshToken: refreshToken,
//           },
//         );

//         setToken(response.data.data.accessToken);
//         setRefreshToken(response.data.data.refreshToken);

//         api.defaults.headers.Authorization = `Bearer ${response.data.data.accessToken}`;
//         processQueue(null, response.data.data.accessToken);

//         return api(originalRequest);
//       } catch (err) {
//         processQueue(err, null);
//         clearAllTokens();
//         window.location.href = "/login";
//         return Promise.reject(err);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   },
// );

// export default api;
