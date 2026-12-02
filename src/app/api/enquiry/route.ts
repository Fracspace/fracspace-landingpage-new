import { NextResponse } from "next/server";

const PROPERTY_ENQUIRY_URL =
  "https://apitest.fracspace.com/api/v1/webApi/propertyEnquiry";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const apiKey = process.env.FRACSPACE_API_KEY || "Fracspace@2024";

    const payload: Record<string, unknown> = {};

    if (body.id && body.token) {
      // Step 2: update existing enquiry using id + token
      payload.id = body.id;
      payload.token = body.token;
    } else {
      // Step 1 (or single-call fallback): create enquiry
      payload.name = body.name;
      payload.phone = body.phone;
      payload.source = body.source || "investments-landing";
    }

    if (body.email) payload.email = body.email;
    if (body.city) payload.city = body.city;
    if (body.budget) payload.budget = body.budget;
    if (body.interestedProperty) {
      payload.interestedProperty = body.interestedProperty;
    }
    if (body.timeline) payload.timeline = body.timeline;

    const res = await fetch(PROPERTY_ENQUIRY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { success: res.ok }, {
      status: res.status,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}
