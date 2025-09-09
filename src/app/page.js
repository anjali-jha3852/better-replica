import Link from "next/link";


export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-700 to-emerald-800 text-white text-center px-6 relative">
        {/* Heading */}
        <h1 className="text-5xl font-bold max-w-3xl leading-tight">
          The first <br /> AI-powered Mortgage
        </h1>

        <p className="mt-6 text-lg max-w-2xl">
          Our tech unlocks lower rates, higher chances of approval,
          and a lightning-fast process from approval to closing. <br />
          <span className="font-semibold">Over $100 billion funded.</span>
        </p>

        {/* CTA Button */}
         <Link
          href="/start"
          className="inline-block bg-green-400 text-green-900 font-semibold px-8 py-4 rounded-full text-lg hover:bg-green-300 transition shadow-lg"
        >
          Start my pre-approval
        </Link>


        <p className="mt-2 text-sm text-gray-200">
          ⏱ 3 min | No hard credit check
        </p>

      {/* Floating Cards */}
<div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
  <div className="bg-white/10 backdrop-blur-md text-white rounded-xl shadow-lg p-6 border border-white/20">
    <p className="font-semibold">
      Congrats, you're pre-approved for a loan up to
    </p>
    <h3 className="text-2xl font-bold text-green-400">$450,000</h3>
  </div>

  <div className="bg-white/10 backdrop-blur-md text-white rounded-xl shadow-lg p-6 border border-white/20">
    <h3 className="text-xl font-bold text-green-400">580 FICO</h3>
    <p>You don’t need perfect credit to qualify.</p>
  </div>

  <div className="bg-white/10 backdrop-blur-md text-white rounded-xl shadow-lg p-6 border border-white/20">
    <h3 className="text-xl font-bold text-green-400">⚡ Instant answers</h3>
    <p>Anytime, anywhere with Betsy™ AI.</p>
  </div>

  <div className="bg-white/10 backdrop-blur-md text-white rounded-xl shadow-lg p-6 border border-white/20 md:col-span-2 lg:col-span-1">
    <h3 className="text-xl font-bold text-green-400">⏳ Fast options</h3>
    <p>See your customized rate options in seconds.</p>
  </div>
</div>

      
      </section>
    </main>
  );
}
