  import api from '../../../axios/apiClient';
  
  export const logOutApi = async () => {
    const res = await api.post('auth/logout');
    return res.data;
  };