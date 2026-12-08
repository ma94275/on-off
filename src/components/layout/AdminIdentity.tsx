"use client";
import { useEffect, useState } from "react";
import { getMe } from "@/entities/auth/api";

// 페이지 이동마다 헤더가 다시 그려져도 깜빡이지 않도록 한 번 받은 계정명을 기억한다.
let cachedUsername: string | null = null;

/** 로그아웃 시 호출해 다음 로그인 계정이 이전 이름을 보지 않게 한다. */
export function clearCachedAdmin() {
  cachedUsername = null;
}

/** 헤더의 관리자 이름 표시. 계정명은 GET /auth/me에서 가져온다. */
export default function AdminIdentity() {
  const [username, setUsername] = useState<string | null>(cachedUsername);

  useEffect(() => {
    if (cachedUsername) return;
    let alive = true;
    getMe()
      .then((user) => {
        cachedUsername = user.username;
        if (alive) setUsername(user.username);
      })
      .catch(() => {
        // 실패하면 이름 자리를 비워 둔다 (401은 apiFetch가 로그인으로 보냄)
      });
    return () => {
      alive = false;
    };
  }, []);

  // 계정별로 관리자1·관리자2처럼 구분되는 이름만 보여준다.
  return (
    <span className="max-w-[10rem] truncate text-[13px] font-medium text-ink">
      {username ?? "…"}
    </span>
  );
}
