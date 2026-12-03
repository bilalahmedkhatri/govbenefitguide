import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

function isAuthorized(header: string, secret: string) {
  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(header);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

// Called by the admin publish flow and by hand after a content change.
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "REVALIDATE_SECRET is not configured." },
      { status: 500 },
    );
  }

  if (!isAuthorized(request.headers.get("authorization") ?? "", secret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { tag?: unknown } | null;
  const tag =
    typeof body?.tag === "string" && body.tag.trim() ? body.tag.trim() : "benefits";

  revalidateTag(tag, "max");
  return NextResponse.json({ revalidated: true, tag });
}
