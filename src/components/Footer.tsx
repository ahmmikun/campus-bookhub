import React from 'react';
import { BookOpen, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="text-blue-500 w-6 h-6" />
              <span className="font-bold text-xl text-white">
                Campus BookHub
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              A student-focused online platform for searching, buying, selling, and renting second-hand books within the university campus. Reduce costs and promote recycling.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/search" className="hover:text-blue-400 transition-colors">Search Books</a></li>
              <li><a href="/marketplace" className="hover:text-blue-400 transition-colors">Marketplace</a></li>
              <li><a href="/sell" className="hover:text-blue-400 transition-colors">Sell/Rent Book</a></li>
              <li><a href="/business" className="hover:text-blue-400 transition-colors">Business Model</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500 mt-1 shrink-0" />
                <span>University Campus, Student Center Building, 2nd Floor</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>support@campusbookhub.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Campus BookHub. Built for Entrepreneurship Course Demo.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
