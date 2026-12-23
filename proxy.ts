import { freebuff } from "./lib/freebuff";

// Refreshes expired sessions before pages render (middleware.ts before Next 16).
export const proxy = freebuff.proxy;

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|fotos/).*)"],
};
