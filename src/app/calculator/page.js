
"use client";
import { useState } from "react";

export default function CalculatorPage() {
  const [homePrice, setHomePrice] = useState(2754200);
  const [downPayment, setDownPayment] = useState(550840);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [loanLength, setLoanLength] = useState(30);
  const [interestRate, setInterestRate] = useState(6.5);
  const [zipCode, setZipCode] = useState("431001");

  // Calculate monthly payment (simple formula)
  const loanAmount = homePrice - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numberOfPayments = loanLength * 12;
  const monthlyPayment =
    (loanAmount * monthlyRate) /
    (1 - Math.pow(1 + monthlyRate, -numberOfPayments));

  return (
    <div className="bg-green-50 min-h-screen text-gray-900 flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-4 border-b bg-white">
        <div className="text-2xl font-bold">Better</div>
        <div className="flex items-center space-x-4">
          <button className="p-2 border rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h2l3.6 7.59-1.35 2.45A1 1 0 008 17h12v-2H9.42l1.1-2h7.48a1 1 0 00.9-.55l3.58-6.49A1 1 0 0021 4H6l-.94-2H1v2h2z" />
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

      {/* Calculator */}
      <main className="p-6 space-y-6 flex-1 max-w-md mx-auto">
        {/* Home Price */}
        <div className="border rounded-xl p-4 bg-white">
          <label className="text-sm text-gray-500 block">Home price</label>
          <input
            type="number"
            value={homePrice}
            onChange={(e) => setHomePrice(Number(e.target.value))}
            className="w-full text-2xl font-semibold outline-none bg-transparent"
          />
        </div>

        {/* Down Payment */}
        <div className="flex border rounded-xl bg-white overflow-hidden">
          <div className="flex-1 p-4">
            <label className="text-sm text-gray-500 block">Down payment</label>
            <input
              type="number"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full text-2xl font-semibold outline-none bg-transparent"
            />
          </div>
          <div className="w-20 border-l flex items-center justify-center font-semibold">
            {downPaymentPercent}%
          </div>
        </div>

        {/* Loan Length */}
        <div className="border rounded-xl p-4 bg-white">
          <label className="text-sm text-gray-500 block">Length of loan</label>
          <select
            value={loanLength}
            onChange={(e) => setLoanLength(Number(e.target.value))}
            className="w-full text-xl font-semibold outline-none bg-transparent"
          >
            <option value={30}>30 years</option>
            <option value={20}>20 years</option>
            <option value={15}>15 years</option>
          </select>
        </div>

        {/* Interest Rate */}
        <div className="border rounded-xl p-4 bg-white">
          <label className="text-sm text-gray-500 block">Interest rate</label>
          <div className="flex items-center">

Anjali, [09-09-2025 11:34]
<input
              type="number"
              step="0.01"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full text-2xl font-semibold outline-none bg-transparent"
            />
            <span className="ml-2 text-xl font-medium">%</span>
          </div>
        </div>

        {/* ZIP Code */}
        <div className="border rounded-xl p-4 bg-white">
          <label className="text-sm text-gray-500 block">ZIP code</label>
          <input
            type="text"
            value={zipCode}
            onChange={(e) => setZipCode(e.target.value)}
            className="w-full text-xl font-semibold outline-none bg-transparent"
          />
        </div>

        {/* Slider */}
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="50"
          className="w-full"
        />

        {/* Monthly Payment */}
        <div>
          <p className="text-gray-600">Monthly payment</p>
          <h2 className="text-3xl font-bold">${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</h2>
        </div>

        {/* Button */}
        <button className="w-full bg-green-600 text-white py-3 rounded-xl text-lg font-medium">
          Get pre-approved
        </button>
      </main>
    </div>
  );
}