import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import Cookies from "js-cookie";
import { APIURL, DevAPIURL } from "../constant/api";
const NO_REFRESH = [
  'auth/login',
  'auth/register',
  'auth/google',
  'auth/refresh',
  'auth/forgot-password',
  'auth/reset-password',
  'auth/verify-email',
  'auth/resend-verification',
];
interface ApiErrorResponse {
  code?: string;
  message?: string;
  status?: string;
}
const api = axios.create({
  baseURL: DevAPIURL,
  withCredentials: true,
});
 const WRONG_PASSWORD_CODE = 'Auth.InvalidCredentials';
api.interceptors.request.use((config) => {
   if (!config.headers.get("Accept-Language")) {
    const locale = Cookies.get("NEXT_LOCALE") || "ar";
    config.headers.set(
      "Accept-Language",
      locale.split("-")[0]
    );
  }
  return config;
});

let isRefreshing = false;

let queue: {
  resolve: () => void;
  reject: (error: unknown) => void;
}[] = [];

function processQueue(error?: unknown) {
  queue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve();
    }
  });

  queue = [];
}

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError<ApiErrorResponse>) => {
     const url: string = error.config?.url ?? '';
     

      
    // return the original error, no refresh
    if (NO_REFRESH.some((path) => url.includes(path))) {
      return Promise.reject(error);
    }
    const originalRequest =
      error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };
      if (error.response?.data?.code === WRONG_PASSWORD_CODE) {
        return Promise.reject(error);
      }
    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    // Never refresh the refresh request itself
    if (originalRequest.url?.includes("/auth/refresh")) {
      redirectToLogin();
      return Promise.reject(error);
    }

    // Another request is already refreshing
    if (isRefreshing) {
      return new Promise<void>((resolve, reject) => {
        queue.push({
          resolve,
          reject,
        });
      }).then(() => {
        return api(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const res = await axios.post(
        `${DevAPIURL}auth/refresh/`,
        {},
        {
          withCredentials: true,
        }
      );

      processQueue();

      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError);

      // redirectToLogin();

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

function redirectToLogin() {
  if (typeof window === "undefined") return;

  const pathname = window.location.pathname;

  const locale =
    pathname.match(/^\/(en|ar)(?=\/|$)/)?.[1] ||
    Cookies.get("NEXT_LOCALE")?.split("-")[0] ||
    "ar";

  window.location.href = `/login`;
}

export default api;