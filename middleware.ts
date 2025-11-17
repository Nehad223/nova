import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();

  // نقرأ كوكي اسم المستخدم
  const adminUser = req.cookies.get("admin_user")?.value;

  // حماية صفحة /admin (باستثناء login)
  if (url.pathname.startsWith("/admin") && !url.pathname.startsWith("/admin/login")) {
    if (!adminUser) {
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
