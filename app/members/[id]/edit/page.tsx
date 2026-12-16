import Link from "next/link";
import { notFound } from "next/navigation";
import MemberForm from "@/components/MemberForm";
import DeleteMemberForm from "@/components/DeleteMemberForm";
import { getMember, isValidMemberId } from "@/lib/members";
import { updateMember } from "@/app/members/actions";

// Props 타입 정의
type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditMemberPage({ params }: Props) {
  // 1. 회원 번호 가져오기
  const { id } = await params;
  const memberId = Number(id);

  // 2. 회원 번호 검증
  if (!isValidMemberId(memberId)) {
    notFound();
  }

  // 3. 회원 정보 조회
  const member = await getMember(memberId);

  // 4. 회원이 없는 경우
  if (!member) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-3xl font-bold">회원 수정</h1>

      {/* 회원 수정 폼 */}
      <MemberForm action={updateMember} member={member} />

      {/* 회원 삭제 폼 */}
      <DeleteMemberForm id={member.id} />

      {/* 회원 목록으로 이동 */}
      <Link href="/members" className="mt-4 block text-blue-600">
        회원 목록으로 돌아가기
      </Link>
    </main>
  );
}
