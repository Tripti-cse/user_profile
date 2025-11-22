export default function Footer() {
  return (
    <footer className="w-full bg-[#0d3b3f] text-white py-6 px-6 mt-0">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-2xl font-bold">Abhiwan<span className="text-teal-300"> Technology</span></h2>
          <p className="mt-3 text-gray-300">
            Empowering financial freedom with secure & seamless payments.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-3">Company</h3>
          <ul className="space-y-2 text-gray-300">
            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>
            <li>Press</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-3">Resources</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Help Center</li>
            <li>Developers</li>
            <li>API Docs</li>
            <li>Security</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-3">Contact</h3>
          <p className="text-gray-300">support@abhiwan.com</p>
          <p className="text-gray-300 mt-2">+91 9990909009</p>
        </div>
      </div>

      <div className="text-center text-gray-400 mt-10 border-t border-gray-600 pt-5">
        © {new Date().getFullYear()} AbhiwanTecnology. All rights reserved.
      </div>
    </footer>
  );
}
