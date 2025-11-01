import { serve } from "https://deno.land/std@0.201.0/http/server.ts";

serve(async (req) => {
  const url = new URL(req.url);

  // Public server listesi API
  if (url.pathname.startsWith("/servers/")) {
    const placeId = url.pathname.split("/")[2];
    try {
      const response = await fetch(
        `https://games.roproxy.com/v1/games/${placeId}/servers/Public?sortOrder=Asc&limit=100`
      );
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.toString() }), {
        headers: { "Content-Type": "application/json" },
        status: 500,
      });
    }
  }

  // Test endpoint
  return new Response("Roblox Deno Backend çalışıyor!");
});
