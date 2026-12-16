import { validate, type Registration } from "@/lib/registration";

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

  // TODO: müraciəti verilənlər bazasına yazmaq və satış komandasına bildiriş göndərmək.
  return Response.json({ ok: true }, { status: 201 });
}
