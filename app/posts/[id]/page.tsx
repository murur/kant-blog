import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  const post = await getPost(Number(id));

  // DB에서 세부 데이터 Fetch 로직 실행
  return (
    <div>
      <h1>게시글 번호: {post.id}</h1>
      <p>{post.title}</p>
      <p>{post.content}</p>
      <LikeButton />
    </div>
  );
}

// Form 태그
/**
 * <form>
 * <input name="userId" value="" />
 * <input name="email" value="" />
 * <input name="userName" value="" />
 * <button type="submit" onClick="자바스크립트">저장</button>
 * </form>
 * GET / POST
 * GET http://kant-shop.com/userId=zack&email=my@gmail.com&userName=LJH
 * POST http://kant-shop.com
 */
