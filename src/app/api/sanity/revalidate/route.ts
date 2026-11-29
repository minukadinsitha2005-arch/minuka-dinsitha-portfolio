import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { PORTFOLIO_CACHE_TAG } from "@/lib/content/portfolio";

const types = new Set(["project", "achievement", "technicalCertification", "testimonial", "venture", "professionalExperience", "technicalSkill"]);

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "Revalidation is not configured." }, { status: 503 });
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string; _id?: string }>(request, secret, true);
    if (!isValidSignature) return Response.json({ error: "Invalid signature." }, { status: 401 });
    if (!body?._type || !types.has(body._type) || !body._id || body._id.startsWith("drafts.") || body._id.startsWith("versions.")) return Response.json({ error: "Unsupported event." }, { status: 400 });
    // Expire immediately so unpublishing/removing consent cannot serve stale server data.
    revalidateTag(PORTFOLIO_CACHE_TAG, { expire: 0 });
    return Response.json({ revalidated: true });
  } catch {
    return Response.json({ error: "Invalid webhook request." }, { status: 400 });
  }
}
