import axiosClient from '@/lib/axiosClient';

export async function loginApi({ id, pw }) {
  const response = await axiosClient.post('/login', { id, pw });
  return response.data;
}
