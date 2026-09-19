export const dynamic = "force-dynamic";

export async function GET() {
  const apiKey = process.env.MONKEYTYPE_API_KEY;
  if (!apiKey) return Response.json({ error: "Metric unavailable" }, { status: 503 });

  try {
    const upstream = await fetch("https://api.monkeytype.com/users/personalBests?mode=time", {
      headers: { Authorization: `ApeKey ${apiKey}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!upstream.ok) throw new Error(`Monkeytype status ${upstream.status}`);

    const payload = await upstream.json();
    const durations = [15, 30, 60, 120];
    const personalBests = Object.fromEntries(
      durations.map((duration) => {
        const best = payload?.data?.[duration]?.[0];
        return [duration, Number.isFinite(best?.wpm) ? {
          wpm: Math.round(best.wpm),
          acc: Math.round(best.acc || 0),
        } : null];
      }),
    );
    if (durations.every((duration) => !personalBests[duration])) {
      throw new Error("Monkeytype response missing time personal bests");
    }

    return Response.json(
      { personalBests },
      { headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } },
    );
  } catch (error) {
    console.error("Monkeytype metric unavailable:", error.message);
    return Response.json({ error: "Metric unavailable" }, { status: 502 });
  }
}
