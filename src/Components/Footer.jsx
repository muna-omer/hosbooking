const Footer = () => {
  return (
    <footer className="bg-gray-300 text-gray-700 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-xl font-bold mb-2 text-indigo-600">MediCare</h3>
          <p className="font-semibold mb-2">Health Center</p>
          <p className="text-sm text-gray-600">
            Providing quality healthcare services with compassion and excellence since 1995.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-2">Quick Links</h4>
          <ul className="text-sm space-y-1">
            <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-600">Our Doctors</a></li>
            <li><a href="#" className="hover:text-indigo-600">Services</a></li>
            <li><a href="#" className="hover:text-indigo-600">Departments</a></li>
            <li><a href="#" className="hover:text-indigo-600">Contact Us</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold mb-2">Services</h4>
          <ul className="text-sm space-y-1">
            <li><a href="#" className="hover:text-indigo-600">Cardiology</a></li>
            <li><a href="#" className="hover:text-indigo-600">Neurology</a></li>
            <li><a href="#" className="hover:text-indigo-600">Pediatrics</a></li>
            <li><a href="#" className="hover:text-indigo-600">Orthopedics</a></li>
            <li><a href="#" className="hover:text-indigo-600">Emergency Care</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold mb-2">Contact Us</h4>
          <p className="text-sm">123 Medical Center Drive</p>
          <p className="text-sm">New York, NY 10001</p>
          <p className="text-sm">+1 (555) 123-4567</p>
          <p className="text-sm">info@medicare.com</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-200 text-gray-600 text-sm py-4 mt-4">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          <p>© 2026 MediCare Health Center. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600">Terms of Service</a>
            <a href="#" className="hover:text-indigo-600">Site</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
