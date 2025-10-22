'use client';
import { useEffect, useState } from 'react';
import { getPosts, deletePost } from '@/services/postService';
import { Post } from '@/types/post';

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getPosts();
      setPosts(data);
    })();
  }, []);

  const handleDelete = async (id: string) => {
    await deletePost(id);
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id} className="border-b py-2 flex justify-between">
            <span>{post.title}</span>
            <button onClick={() => handleDelete(post.id)} className="text-red-600">Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
