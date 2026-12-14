import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kant Blog",
  description: "Next.js 블로그 실습",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        {/* 모든 메뉴에서 공통적으로 표현하는 */}
        <nav>
          <Link href="/">홈</Link>|<Link href="/posts">글 목록</Link>|{" "}
          <Link href="/abouts">소개</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
