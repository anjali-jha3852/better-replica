export default function AboutPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen flex flex-col">
     
      <header className="flex justify-between items-center p-4 border-b">
        <div className="text-2xl font-bold">Better</div>
        <div className="flex items-center space-x-4">
          <button className="p-2 border rounded-full">
           
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M3 5h2l3.6 7.59-1.35 2.45A1 1 0 008 17h12v-2H9.42l1.1-2h7.48a1 1 0 00.9-.55l3.58-6.49A1 1 0 0021 4H6l-.94-2H1v2h2z" />
            </svg>
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full">Continue</button>
          <button>
           
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      
      <main className="flex flex-col items-center justify-center text-center px-6 py-16 flex-1">
        <h2 className="text-green-700 text-xl font-medium mb-4">Our mission</h2>
        <h1 className="text-2xl md:text-3xl font-semibold leading-relaxed">
          We’re making homeownership simpler,<br />
          faster — and most importantly, more<br />
          accessible for all Americans.
        </h1>
      </main>
    </div>
  );
}