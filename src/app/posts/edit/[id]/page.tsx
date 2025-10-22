export default function EditPostPage({ params }: { params: { id: string } }) {
  return <div className='p-8'>Editing post ID: {params.id}</div>;
}
