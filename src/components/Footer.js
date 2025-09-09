"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Footer Logo and Description */}
        <div>
          <h2 className="text-xl font-bold mb-2">Better Mortgage Corporation</h2>
          <p className="text-gray-600">
            Better Mortgage Corporation is a direct lender dedicated to providing a fast, transparent digital mortgage experience backed by superior customer support.
          </p>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
          <p>Schedule a conversation</p>
          <p className="mt-2 text-gray-600">hello@better.com</p>
          <p className="text-gray-600">415-523-8837</p>
        </div>

        {/* Links Section */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Resources</h3>
          <ul className="text-gray-600 space-y-1">
            <li>FAQ</li>
            <li>Legal</li>
            <li>NMLS Consumer Access</li>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>Disclosures & Licensing</li>
            <li>Affiliated Business</li>
          </ul>
        </div>
      </div>

      {/* Full Legal Text */}
      <div className="mt-8 text-gray-500 text-sm space-y-2">
        <p>
          © 2025 Better Home & Finance Holding Company and/or its affiliates. Better is a family of companies. Better Mortgage Corporation provides home loans; Better Real Estate, LLC and Better Real Estate California Inc License # 02164055 provides real estate services; Better Cover, LLC sells insurance products; Better Settlement Services provides title insurance services; Better Connect, LLC dba Better Attorney Match provides real estate attorney connection services; and Better Inspect, LLC provides home inspection services. All rights reserved.
        </p>
        <p>
          Home lending products offered by Better Mortgage Corporation. Better Mortgage Corporation is a direct lender. NMLS #330511. 1 World Trade Center, 80th Floor, New York, NY 10007. Loans made or arranged pursuant to a California Finance Lenders Law License. Not available in all states. Equal Housing Lender. NMLS Consumer Access
        </p>
      </div>
    </footer>
  );
}
