import Link from "next/link";
import Image from "next/image";

export default async function Profile({ searchParams }) {
  const params = await searchParams;
  const { name, login, avatar, bio, followers, following, repos } = params;

  if (!login) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <div className="text-center space-y-4">
          <p className="text-gray-400">No user data found.</p>
          <Link href="/" className="text-blue-400 hover:underline">
            Go back and sign in
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white">
      <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-md space-y-4 text-center shadow-xl">
        <Image
          src={avatar}
          alt={name}
          width={96}
          height={96}
          className="rounded-full mx-auto"
        />
        <h2 className="text-2xl font-bold">{name}</h2>
        <p className="text-gray-400">@{login}</p>
        {bio && <p className="text-sm text-gray-300">{bio}</p>}
        <div className="flex justify-center gap-6 text-sm text-gray-400 pt-2">
          <span><strong className="text-white">{followers}</strong> followers</span>
          <span><strong className="text-white">{following}</strong> following</span>
          <span><strong className="text-white">{repos}</strong> repos</span>
        </div>
        <Link href="/" className="inline-block mt-4 text-sm text-gray-500 hover:text-white transition">
          ← Sign out
        </Link>
      </div>
    </main>
  );
}