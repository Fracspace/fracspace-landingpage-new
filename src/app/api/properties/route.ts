import { NextResponse } from "next/server";

const PROPERTIES_API_URL =
  "https://apitest.fracspace.com/api/users/getPropertyDetails";

interface RawProperty {
  _id?: string;
  name?: string;
  city?: string;
  Location?: string;
  Description?: string;
  FC_Price?: string;
  PropertyType?: string;
  AvailableFractions?: number;
  H_property?: boolean;
  num?: number;
  LocationImage?: string;
  image?: Record<string, string>;
}

function formatInrShort(raw?: string): string {
  const digits = Number(String(raw || "").replace(/[^0-9]/g, ""));
  if (!digits) return "On Request";
  if (digits >= 10000000) {
    const cr = digits / 10000000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(1)} Cr`;
  }
  if (digits >= 100000) {
    const lakhs = digits / 100000;
    return `₹${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(1)} Lakhs`;
  }
  return `₹${digits.toLocaleString("en-IN")}`;
}

function isPropertyAvailable(p: RawProperty): boolean {
  const cityLower = p?.city?.toLowerCase() || "";
  if (
    cityLower === "hyderabad" ||
    cityLower === "munnar" ||
    cityLower === "alleppey"
  ) {
    return p?.AvailableFractions !== 0;
  }
  return p?.H_property === true || (p?.AvailableFractions ?? 0) > 0;
}

export async function GET() {
  try {
    const apiKey = process.env.FRACSPACE_API_KEY || "Fracspace@2024";
    const res = await fetch(PROPERTIES_API_URL, {
      method: "GET",
      headers: {
        "x-api-key": apiKey,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, properties: [] },
        { status: res.status }
      );
    }

    const json = await res.json();
    const list: RawProperty[] =
      json?.data?.properties || json?.properties || [];

    // 1. Base filter: domestic & active properties (excluding specific IDs/names and kiosk)
    const raw = list.filter(
      (p) =>
        p?._id !== "65ba3687d41d5864da96629f" &&
        !p?.name
          ?.replace(/\s+/g, " ")
          ?.toUpperCase()
          ?.includes("WATERFRONT ECHOS") &&
        p?.name?.toUpperCase() !== "LAKEVIEW BY FRACSPACE CEYLON" &&
        p?.PropertyType !== "forKiosk" &&
        (p?.PropertyType === "Domastic" ||
          p?.PropertyType?.toLowerCase() === "domestic")
    );

    // 2. Region grouping & sorting by (a.num || 0) - (b.num || 0)
    const sortByNum = (a: RawProperty, b: RawProperty) =>
      (a.num || 0) - (b.num || 0);

    const kerala = raw
      .filter((p) => {
        const c = p?.city?.toLowerCase() || "";
        return c === "munnar" || c === "alleppey";
      })
      .sort(sortByNum);

    const karnataka = raw
      .filter((p) => {
        const c = p?.city?.toLowerCase() || "";
        return c === "kabini" || c === "manipal";
      })
      .sort(sortByNum);

    const varanasi = raw
      .filter((p) => (p?.city?.toLowerCase() || "") === "varanasi")
      .sort(sortByNum);

    const hyderabad = raw
      .filter(
        (p) =>
          (p?.city?.toLowerCase() || "") === "hyderabad" &&
          !p?.name?.toUpperCase().includes("FRACSPACE DATES COUNTY")
      )
      .sort(sortByNum);

    const goa = raw
      .filter((p) => (p?.city?.toLowerCase() || "") === "goa")
      .sort(sortByNum);

    const grouped = [...hyderabad, ...karnataka, ...kerala, ...varanasi, ...goa];

    // 3. Fast Selling ("available") filter
    const fastSelling = grouped.filter(isPropertyAvailable).map((p) => ({
      id: p._id || "",
      name: p.name || "",
      city: p.city || "",
      location: p.Location || p.city || "",
      description: (p.Description || "").trim(),
      image: p.image?.Image1 || p.LocationImage || "",
      startsFrom: formatInrShort(p.FC_Price),
      yield: "8–12%",
      appreciation: "12–20%",
      badge: p.H_property ? "Fast Selling" : "Available",
      isHot: p.H_property === true,
      availableFractions: p.AvailableFractions ?? 0,
    }));

    return NextResponse.json({ success: true, properties: fastSelling });
  } catch {
    return NextResponse.json(
      { success: false, properties: [] },
      { status: 500 }
    );
  }
}
