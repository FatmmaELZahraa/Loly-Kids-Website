// axios/server.ts
import 'server-only';
import axios from 'axios';
import { cookies } from 'next/headers';
import { APIURL } from '../constant/api';

const serverApi = axios.create({ baseURL: APIURL });

serverApi.interceptors.request.use(async (config) => {
  const cookieStore = await cookies();
  config.headers.Cookie = cookieStore.toString();

  const jwt = cookieStore.get('jwt')?.value;
  if (jwt) config.headers.Authorization = `Bearer ${jwt}`;

  return config;
});

export default serverApi;