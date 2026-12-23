// השרת של האתר. בלי מפתחות ובלי שמירת מידע.
//   /         מחזיר JSON על הבקשה עצמה: מי ענה, מאיפה ומתי
//   /?dish=1  השף עונה אם יש במנה אגוזים (תפריט לדוגמה)
const DISHES = {
  1: { dish: "בקלאווה", nuts: true, answer: "כן, יש בה פיסטוקים." },
  2: { dish: "שקשוקה", nuts: false, answer: "לא, אין בה אגוזים." },
  3: { dish: "עוגת גזר", nuts: true, answer: "כן, יש בה אגוזי מלך." },
};

const ALLOWED = [
  /^https:\/\/([a-z0-9-]+\.)?livnat-benson\.pages\.dev$/,
  /^http:\/\/localhost:\d+$/,
];

export default {
  async fetch(request) {
    const { pathname, searchParams } = new URL(request.url);
    const origin = request.headers.get("Origin") ?? "";
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      Vary: "Origin",
    };
    if (ALLOWED.some((re) => re.test(origin))) headers["Access-Control-Allow-Origin"] = origin;
    const json = (body, status = 200, extra = {}) =>
      new Response(JSON.stringify(body, null, 2), { status, headers: { ...headers, ...extra } });

    if (request.method !== "GET") return json({ ok: false, error: "method_not_allowed" }, 405, { Allow: "GET" });
    if (pathname !== "/") return json({ ok: false, error: "not_found" }, 404);

    if (searchParams.has("dish")) {
      const id = searchParams.get("dish");
      if (!Object.hasOwn(DISHES, id)) return json({ ok: false, error: "אין מנה כזאת בתפריט." }, 404);
      return json({ ok: true, ...DISHES[id] });
    }

    const cf = request.cf ?? {};
    return json({
      ok: true,
      message: "שלום מהשרת של לבנת",
      dataCenter: cf.colo ?? null,
      visitorCountry: cf.country ?? null,
      protocol: cf.httpProtocol ?? null,
      tls: cf.tlsVersion ?? null,
      serverTime: new Date().toISOString(),
    });
  },
};
