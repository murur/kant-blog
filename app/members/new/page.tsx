import Link from "next/link";
import MemberForm from "@/components/MemberForm";
import { createMember } from "@/app/members/actions";

export default function NewMemberPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-3xl font-bold">회원가입</h1>

      {/* 회원가입 폼 */}
      <MemberForm action={createMember} />

      <Link href="/members" className="mt-4 block text-blue-600">
        회원 목록으로 돌아가기
      </Link>
    </main>
  );
}
