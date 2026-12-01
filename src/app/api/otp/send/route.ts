import { NextResponse } from "next/server";

const OTP_API_URL =
  "https://apitest.fracspace.com/api/users/sendOTPForMobileVerification";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const res = await fetch(OTP_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "Fracspace@2024",
      },
      body: JSON.stringify({
        phoneNumber: body.phoneNumber,
        smsCountry: body.smsCountry ?? true,
      }),
    });

    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { success: res.ok }, {
      status: res.status,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Could not send OTP. Please try again." },
      { status: 500 }
    );
  }
}
