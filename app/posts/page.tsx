export default async function PostsPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return <div>게시글 목록</div>;
}
