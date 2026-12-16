"use server";

import { isValidMemberId } from "@/lib/members";
import { pool } from "@/lib/db";
import { DatabaseError } from "pg";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// 이메일 중복 오류 확인
function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

// 회원가입
export async function createMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 1. 폼 입력값 가져오기
  const email = String(formData.get("email") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "");

  // 2. 빈 값 검증
  if (!email || !name || !password || !passwordConfirm) {
    return "모든 항목을 입력해 주세요.";
  }

  // 3. 이메일 검증
  if (email.indexOf("@") <= 0) {
    return "올바른 이메일을 입력해 주세요.";
  }

  // 4. 이름 길이 검증
  if (name.length < 2 || name.length > 20) {
    return "이름은 2~20자로 입력해 주세요.";
  }

  // 5. 비밀번호 일치 여부 확인
  if (password !== passwordConfirm) {
    return "비밀번호가 일치하지 않습니다.";
  }

  // 6. 데이터베이스에 회원 저장
  try {
    await pool.query(
      `INSERT INTO public.members (email, name, password)
       VALUES ($1, $2, $3)`,
      [email, name, password],
    );
  } catch (error) {
    // 이메일 중복 확인
    if (isDuplicateEmail(error)) {
      return "이미 가입된 이메일입니다.";
    }

    console.error(error);
    return "회원가입에 실패했습니다.";
  }

  // 7. 회원 목록 갱신 및 이동
  revalidatePath("/members");
  redirect("/members");
}

// 회원 정보 수정
export async function updateMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 1. 폼 입력값 가져오기
  const id = Number(formData.get("id"));
  const email = String(formData.get("email") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();

  // 2. 회원 번호 검증
  if (!isValidMemberId(id)) {
    return "잘못된 회원 번호입니다.";
  }

  // 3. 빈 값 검증
  if (!email || !name) {
    return "모든 항목을 입력해 주세요.";
  }

  // 4. 이메일 검증
  if (email.indexOf("@") <= 0) {
    return "올바른 이메일을 입력해 주세요.";
  }

  // 5. 이름 길이 검증
  if (name.length < 2 || name.length > 20) {
    return "이름은 2~20자로 입력해 주세요.";
  }

  // 6. 회원 정보 수정
  try {
    const result = await pool.query(
      `UPDATE public.members
       SET email = $1, name = $2
       WHERE id = $3`,
      [email, name, id],
    );

    if (result.rowCount === 0) {
      return "존재하지 않는 회원입니다.";
    }
  } catch (error) {
    // 이메일 중복 확인
    if (isDuplicateEmail(error)) {
      return "이미 가입된 이메일입니다.";
    }

    console.error(error);
    return "회원 수정에 실패했습니다.";
  }

  // 7. 회원 목록 갱신 및 이동
  revalidatePath("/members");
  redirect("/members");
}

// 회원 삭제
export async function deleteMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 1. 삭제할 회원 번호 가져오기
  const id = Number(formData.get("id"));

  // 2. 회원 번호 검증
  if (!isValidMemberId(id)) {
    return "잘못된 회원 번호입니다.";
  }

  // 3. 회원 삭제
  try {
    const result = await pool.query(
      `DELETE FROM public.members
       WHERE id = $1`,
      [id],
    );

    // 삭제된 회원이 없는 경우
    if (result.rowCount === 0) {
      return "존재하지 않는 회원입니다.";
    }
  } catch (error) {
    console.error(error);
    return "회원 삭제에 실패했습니다.";
  }

  // 4. 회원 목록 갱신
  revalidatePath("/members");

  // 5. 회원 목록으로 이동
  redirect("/members");
}
