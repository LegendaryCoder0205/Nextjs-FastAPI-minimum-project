import axiosClient from '@/lib/axiosClient';
import { Post } from '@/types/post';

export const getPosts = async (): Promise<Post[]> => {
  const res = await axiosClient.get('/posts');
  return res.data;
};

export const createPost = async (data: Partial<Post>) => {
  const res = await axiosClient.post('/posts/new', data);
  return res.data;
};

export const editPost = async (id: string, data: Partial<Post>) => {
  const res = await axiosClient.put(`/posts/edit/${id}`, data);
  return res.data;
};

export const deletePost = async (id: string) => {
  const res = await axiosClient.delete(`/posts/delete/${id}`);
  return res.data;
};
