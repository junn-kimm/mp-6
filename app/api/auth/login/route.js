export function GET() {
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID,
    redirect_uri: process.env.REDIRECT_URI,
    scope: "read:user user:email",
  });

  return Response.redirect(
    `https://github.com/login/oauth/authorize?${params}`
  );
}