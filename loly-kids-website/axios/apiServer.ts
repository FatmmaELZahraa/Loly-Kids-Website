// axios/server.ts
import 'server-only';
import axios from 'axios';
import { cookies } from 'next/headers';
import { APIURL } from '../constant/api';

// Server-side Axios cannot resolve the browser-relative /api rewrite URL.
const serverApi = axios.create({ baseURL: APIURL });
serverApi.interceptors.request.use(async (config) => {
  const cookieStore = await cookies();
  config.headers.Cookie = cookieStore.toString();
   const locale = cookieStore.get("NEXT_LOCALE")?.value || "ar";
  if (!config.headers.get("Accept-Language")) {
    config.headers["Accept-Language"] = locale;
  }

  const jwt = cookieStore.get('loly_access')?.value;
  if (jwt) config.headers.Authorization = `Bearer ${jwt}`;

  return config;
});

export default serverApi;
