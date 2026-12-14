/**
 * /posts/2 => params id = 2
 */

export default async function PostsPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값
  // DB에서 세부 데이터 Fetch 로직 실행
  return <h1>게시글 번호 {id}</h1>;
}
