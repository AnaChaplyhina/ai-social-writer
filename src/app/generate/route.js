export async function POST(req) {
  try {
    const body = await req.json();
    const { platform = "instagram", topic = "coffee", tone = "friendly" } = body || {};

    const content = {
      platform,
      topic,
      tone,
      post: `Here’s a ${tone} ${platform} post about ${topic}:
- Hook: Your morning ritual just got better ☕
- Body: Freshly brewed tips and flavor notes to try today.
- CTA: Share your cup! #coffeelovers #morningvibes`
    };

    return new Response(JSON.stringify(content), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Bad request" }), { status: 400 });
  }
}
