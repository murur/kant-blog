"use client";

import { useActionState } from "react";
import { deleteMember } from "@/app/members/actions";

// 1. Props 타입 정의
type Props = {
  id: number;
};

export default function DeleteMemberForm({ id }: Props) {
  // 2. Server Action 상태 관리
  const [message, formAction, pending] = useActionState(deleteMember, "");

  return (
    <form action={formAction} className="mt-6">
      {/* 3. 삭제할 회원 번호 전달 */}
      <input type="hidden" name="id" value={id} />

      {/* 4. 서버 오류 메시지 */}
      {message && <p className="text-red-600">{message}</p>}

      {/* 5. 회원 삭제 버튼 */}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "삭제 중..." : "회원 삭제"}
      </button>
    </form>
  );
}
