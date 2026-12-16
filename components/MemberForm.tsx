"use client";

import { useActionState } from "react";
import type { Member } from "@/lib/types";

// Props 타입 정의
type Props = {
  action: (prev: string, formData: FormData) => Promise<string>;
  member?: Member;
};

export default function MemberForm({ action, member }: Props) {
  const [message, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="space-y-4">
      {/* 회원 수정 시 회원 번호 전달 */}
      {member && <input type="hidden" name="id" value={member.id} />}

      {/* 이메일 */}
      <label className="block">
        이메일
        <input
          type="email"
          name="email"
          defaultValue={member?.email ?? ""}
          required
          className="block w-full rounded border p-2"
        />
      </label>

      {/* 이름 */}
      <label className="block">
        이름
        <input
          type="text"
          name="name"
          defaultValue={member?.name ?? ""}
          required
          className="block w-full rounded border p-2"
        />
      </label>

      {/* 회원가입일 때만 비밀번호 표시 */}
      {!member && (
        <>
          <label className="block">
            비밀번호
            <input
              type="password"
              name="password"
              required
              className="block w-full rounded border p-2"
            />
          </label>

          <label className="block">
            비밀번호 확인
            <input
              type="password"
              name="passwordConfirm"
              required
              className="block w-full rounded border p-2"
            />
          </label>
        </>
      )}

      {/* 서버 검증 메시지 */}
      {message && <p className="text-red-600">{message}</p>}

      {/* 제출 버튼 */}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "처리 중..." : member ? "회원 수정" : "회원가입"}
      </button>
    </form>
  );
}
