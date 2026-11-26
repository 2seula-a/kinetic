import { useState } from "react";

const accountsKey = "kinetic-accounts-v1";
const sessionKey = "kinetic-session-v1";

function accounts() {
  try {
    const value = JSON.parse(localStorage.getItem(accountsKey));
    return Array.isArray(value) ? value.filter((item) => item && typeof item.id === "string") : [];
  } catch {
    return [];
  }
}

async function verifier(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 210000 },
    key, 256,
  );
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function useAccount() {
  const [member, setMember] = useState(() => {
    try { return accounts().find(({ id }) => id === localStorage.getItem(sessionKey)) ?? null; }
    catch { return null; }
  });

  function signIn(account) {
    localStorage.setItem(sessionKey, account.id);
    setMember(account);
  }

  async function join({ name, nickname, email, password, interests }) {
    const id = crypto.randomUUID();
    const salt = crypto.randomUUID();
    const hash = await verifier(password, salt);
    const existing = accounts();
    if (existing.some((account) => account.email === email)) return "이미 가입한 이메일입니다.";
    const account = { id, name, nickname, email, interests, salt, hash };
    localStorage.setItem(accountsKey, JSON.stringify([...existing, account]));
    signIn(account);
  }

  async function login(email, password) {
    const account = accounts().find((item) => item.email === email);
    if (!account || await verifier(password, account.salt) !== account.hash) return "이메일 또는 비밀번호를 확인해 주세요.";
    signIn(account);
  }

  function logout() {
    try { localStorage.removeItem(sessionKey); }
    catch { return false; }
    setMember(null);
    return true;
  }

  return { member, join, login, logout };
}
