import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-6xl font-bold text-center max-w-4xl">
        Stop Overspending on AI Tools
      </h1>

      <p className="text-gray-400 mt-6 text-xl text-center max-w-2xl">
        Audit your startup's AI stack and discover hidden savings across ChatGPT,
        Claude, Cursor, Copilot, and more.
      </p>

      <Link href="/audit">
  <button className="mt-8 bg-white text-black px-8 py-4 rounded-xl font-semibold">
    Run Free Audit
  </button>
</Link>
    </main>
  );
}
