import { connection } from "next/server";
import { pool } from "@/lib/db";
import type { Member } from "@/lib/types";

// STEP 1. 회원 번호 검증
export function isValidMemberId(id: number): boolean {
  // 회원 번호가 0보다 큰 값인지 검사하는 코드
  return Number.isInteger(id) && id > 0;
}

// STEP 2. 전체 회원 조회
// 회원 데이터를 배열 형태로 반환하는 비동기 함수
export async function getMembers(): Promise<Member[]> {
  await connection();

  const result = await pool.query<Member>(
    `SELECT id, email, name, created_at
     FROM public.members
     ORDER BY id DESC`,
  );

  return result.rows;
}

// STEP 3. 특정 회원 조회
export async function getMember(id: number): Promise<Member | undefined> {
  await connection();

  const result = await pool.query<Member>(
    `SELECT id, email, name, created_at
     FROM public.members
     WHERE id = $1`,
    [id],
  );

  return result.rows[0];
}
