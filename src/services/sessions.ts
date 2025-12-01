"use server";

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";

const USER_SESSION_KEY = "gettranzport-session";
const GOOGLE_SESSION_KEY = "google-session";

const EXPIRY_TIME =
  process.env.NODE_ENV === "development" ? 2 * 60 * 60 * 1000 : 5 * 60 * 1000;

export async function getGoogleSessionKey() {
  return GOOGLE_SESSION_KEY;
}

export async function getUserSessionKey() {
  return USER_SESSION_KEY;
}

export async function getExpiryTime() {
  return EXPIRY_TIME;
}

const secretKey = process.env.SECRET_KEY!;

const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: EncryptData) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${await getExpiryTime()} sec from now`)
    .sign(key);
}

/* eslint-disable  @typescript-eslint/no-explicit-any */
export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ["HS256"],
    });

    return payload;
  } catch (error) {
    console.error("Failed to verify session:", error);
    return null;
  }
}

export async function setCookie(userData: UserDataAndAccessToken) {
  await clearGoogleCookie();

  const expires = new Date(Date.now() + (await getExpiryTime()));
  const session = await encrypt({ userData, expires });
  const cookieStore = await cookies();

  cookieStore.set(await getUserSessionKey(), session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expires,
    sameSite: "lax",
    path: "/",
  });
}

export async function setGoogleCookie(googleToken: GoogleToken) {
  const expires = new Date(Date.now() + (await getExpiryTime()));
  const session = await encrypt({ googleToken, expires });
  const cookieStore = await cookies();

  cookieStore.set(await getGoogleSessionKey(), session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expires,
    sameSite: "lax",
    path: "/",
  });
}

export async function updateSession(request: NextRequest) {
  const user = await getUserSession();

  const path = request.nextUrl.pathname;

  if (!user && (path?.startsWith("/carrier") || path?.startsWith("/user"))) {
    return NextResponse.redirect(new URL(`/?query=auth`, request.url));
  }

  if (!user) {
    return NextResponse.next();
  }

  // Refresh the session so it doesn't expire
  user.expires = new Date(Date.now() + (await getExpiryTime()));
  const res = NextResponse.next();
  res.cookies.set({
    name: await getUserSessionKey(),
    value: await encrypt(user),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: user.expires,
  });
  return res;
}

export async function getUserSession(): Promise<UserSession | null> {
  const cookieStore = await cookies();

  const session = cookieStore.get(await getUserSessionKey())?.value;

  if (!session) return null;

  return await decrypt(session);
}

export async function getGoogleSession(): Promise<GoogleSession | null> {
  const cookieStore = await cookies();

  const session = cookieStore.get(await getGoogleSessionKey())?.value;
  if (!session) return null;
  return await decrypt(session);
}

export async function getUser(): Promise<string | undefined> {
  const session = await getUserSession();
  
  if (!session?.userData) {
    return redirect("/");
  }

  return session.userData?.access_token;
}

export async function logout() {
  const cookieStore = await cookies();

  cookieStore.set(await getUserSessionKey(), "", { expires: new Date(0) });
}

export async function clearGoogleCookie() {
  const cookieStore = await cookies();

  cookieStore.set(await getGoogleSessionKey(), "", { expires: new Date(0) });
}
