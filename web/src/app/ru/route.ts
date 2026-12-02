import { NextResponse } from "next/server";

/** arcanora.online/ru — opens the site in Russian (links from Telegram). */
export function GET(req: Request) {
  const base = (process.env.APP_URL || new URL(req.url).origin).replace(/\/+$/, "");
  const res = NextResponse.redirect(`${base}/`, 303);
  res.cookies.set("mm-lang", "ru", { path: "/", maxAge: 31536000, sameSite: "lax" });
  return res;
}
