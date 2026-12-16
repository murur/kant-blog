"use client";

import { useActionState } from "react";
import { Post } from "@/lib/types";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  // 수정 모드일 때만 전달되는 기존 게시글 (작성 모드에서는 없음)
  post?: Post;
};

export default function PostForm({ action, post }: PostFormProps) {
  // state : 서버 응답 메시지, formAction : 폼 제출 함수
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="post-form">
      {/* 수정 모드: 어떤 글을 수정할지 서버에 id를 함께 보냄 */}
      {post && <input type="hidden" name="id" value={post.id} />}
      <label>
        제목 <input name="title" defaultValue={post?.title} required></input>
      </label>
      <label>
        내용{" "}
        <textarea
          name="content"
          defaultValue={post?.content}
          required
        ></textarea>
      </label>
      {/* 처리 중에 중복 제출을 방지하기 위해 버튼을 비활성화 */}
      <button type="submit" disabled={pending}>
        {pending ? "저장 중 ..." : "저장"}
      </button>

      {/* 서버가 반환한 메시지 출력 */}
      <p>{state}</p>
    </form>
  );
}
