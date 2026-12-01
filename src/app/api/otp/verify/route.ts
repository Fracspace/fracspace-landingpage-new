import { NextResponse } from "next/server";

const OTP_VERIFY_URL =
  "https://apitest.fracspace.com/api/users/verifyOTPForMobileVerification";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const res = await fetch(OTP_VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "Fracspace@2024",
      },
      body: JSON.stringify({
        phoneNumber: body.phoneNumber,
        otp: body.otp,
        smsCountry: body.smsCountry ?? true,
      }),
    });

    const data = await res.json().catch(() => null);
    return NextResponse.json(data ?? { success: res.ok }, {
      status: res.status,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Verification failed. Please try again." },
      { status: 500 }
    );
  }
}
