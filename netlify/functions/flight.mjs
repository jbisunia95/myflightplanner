// Clearway flight lookup: forwards a flight-number search to AeroDataBox (via RapidAPI)
// so the API key stays secret on Netlify instead of in the web page.
// Set the environment variable AERODATABOX_KEY in Netlify: Site configuration > Environment variables.
export default async (req) => {
  const url = new URL(req.url);
  const number = (url.searchParams.get("number") || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  const date = url.searchParams.get("date") || "";
  const json = (body, status = 200, extra = {}) =>
    new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...extra } });

  if (!/^[A-Z0-9]{3,8}$/.test(number) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return json({ error: "Enter a flight number like DL1442 and a date." }, 400);
  }
  const key = process.env.AERODATABOX_KEY;
  if (!key) return json({ error: "Flight lookup isn't set up yet: add AERODATABOX_KEY in Netlify's environment variables." }, 500);

  const api = `https://aerodatabox.p.rapidapi.com/flights/number/${number}/${date}?withAircraftImage=false&withLocation=false`;
  try {
    const r = await fetch(api, { headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": "aerodatabox.p.rapidapi.com" } });
    if (r.status === 204 || r.status === 404) return json([]);
    if (r.status === 429) return json({ error: "Monthly flight-lookup limit reached." }, 429);
    if (!r.ok) return json({ error: `Flight data service error (${r.status}).` }, 502);
    return new Response(await r.text(), {
      headers: { "content-type": "application/json", "cache-control": "public, max-age=300" },
    });
  } catch {
    return json({ error: "Couldn't reach the flight data service. Try again shortly." }, 502);
  }
};

export const config = { path: "/api/flight" };
