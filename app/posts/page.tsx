import Link from "next/link";

export default async function PostsPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <div>
      <h1>게시글 목록</h1>
      <ul>
        <li>
          <Link href="/post/1">첫 번째 포스트</Link>
        </li>
        <li>
          <Link href="/post/1">두 번째 포스트</Link>
        </li>
      </ul>
    </div>
  );
}
