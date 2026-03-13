
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query) {
    return new Response(JSON.stringify({ error: "Missing query" }), {
      status: 400,
    });
  }

  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(
          process.env.SPOTIFY_CLIENT_ID + ":" + process.env.SPOTIFY_CLIENT_SECRET
        ).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const tokenData = await tokenRes.json();

  if (!tokenRes.ok || !tokenData.access_token) {
    return new Response(JSON.stringify({ error: "Failed to get token" }), {
      status: 500,
    });
  }

  const accessToken = tokenData.access_token;

  const searchRes = await fetch(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=playlist&limit=1`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const data = await searchRes.json();

  if (!data.playlists?.items?.length) {
    return new Response(JSON.stringify({ error: "No playlist found" }), {
      status: 404,
    });
  }

  const playlistId = data.playlists.items[0].id;

  return new Response(
    JSON.stringify({
      embedUrl: `https://open.spotify.com/embed/playlist/${playlistId}`,
    }),
    { status: 200 }
  );
}

