import { redirect } from "next/navigation";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return new Response("Missing authorization code", { status: 400 });
  }

  const tokenRes = await fetch(
    "https://github.com/login/oauth/access_token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET, // NEVER sent to client
        code,
        redirect_uri: process.env.REDIRECT_URI,
      }),
    }
  );

  const tokenData = await tokenRes.json();
  const accessToken = tokenData.access_token;

  if (!accessToken) {
    return new Response("Failed to get access token", { status: 400 });
  }

  const userRes = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const user = await userRes.json();

  const userParams = new URLSearchParams({
    name: user.name || user.login,
    login: user.login,
    avatar: user.avatar_url,
    bio: user.bio || "",
    followers: user.followers,
    following: user.following,
    repos: user.public_repos,
  });

  return redirect(`/profile?${userParams}`);
}