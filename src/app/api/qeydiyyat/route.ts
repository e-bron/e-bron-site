import { validate, type Registration } from "@/lib/registration";

const FAILED = "Müraciət göndərilmədi. Bir az sonra yenidən cəhd edin.";

/**
 * Saves the request to the admin panel's Growth list.
 *
 * The site holds only the public (anon) key: all it may do with it is call
 * the submit_business_lead database function, which validates the fields
 * again, limits the rate and adds the lead. Nothing is reported as sent
 * unless the database accepted it.
 */
export async function POST(request: Request) {
  let body: Partial<Registration>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Yanlış sorğu" }, { status: 400 });
  }

  const errors = validate(body);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error("qeydiyyat: SUPABASE_URL / SUPABASE_ANON_KEY are not set");
    return Response.json({ ok: false, message: FAILED }, { status: 503 });
  }

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/submit_business_lead`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        p_business_type: body.businessType,
        p_business_name: body.businessName,
        p_staff_size: body.staffSize,
        p_district: body.district,
        p_address: body.address,
        p_lat: body.lat,
        p_lng: body.lng,
        p_full_name: body.fullName,
        p_phone: body.phone,
        p_email: body.email,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (res.ok) return Response.json({ ok: true }, { status: 201 });

    const detail = await res.text();
    if (detail.includes("too_many_requests")) {
      return Response.json(
        { ok: false, message: "Bu nömrədən artıq müraciət göndərilib. Sizinlə əlaqə saxlayacağıq." },
        { status: 429 },
      );
    }
    if (detail.includes("invalid_lead")) {
      return Response.json(
        { ok: false, message: "Məlumatları yoxlayıb yenidən cəhd edin." },
        { status: 422 },
      );
    }
    console.error("qeydiyyat: database refused the request", res.status, detail.slice(0, 300));
  } catch (e) {
    console.error("qeydiyyat: could not reach the database", e);
  }
  return Response.json({ ok: false, message: FAILED }, { status: 502 });
}
