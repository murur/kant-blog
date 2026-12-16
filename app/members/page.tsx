import Link from "next/link";
import { getMembers } from "@/lib/members";

export default async function MembersPage() {
  // 전체 회원 조회
  const members = await getMembers();

  return (
    <main className="p-6">
      {/* 제목 및 회원가입 버튼 */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">회원 목록</h1>

        <Link
          href="/members/new"
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          회원가입
        </Link>
      </div>

      {/* 회원이 없는 경우 */}
      {members.length === 0 ? (
        <p>가입한 회원이 없습니다.</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="p-3">번호</th>
              <th className="p-3">이메일</th>
              <th className="p-3">이름</th>
              <th className="p-3">가입일</th>
              <th className="p-3">관리</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b text-center">
                <td className="p-3">{member.id}</td>

                <td className="p-3">{member.email}</td>

                <td className="p-3">{member.name}</td>

                <td className="p-3">
                  {member.created_at.toLocaleDateString("ko-KR")}
                </td>

                <td className="p-3">
                  <Link
                    href={`/members/${member.id}/edit`}
                    className="text-blue-600"
                  >
                    수정
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
