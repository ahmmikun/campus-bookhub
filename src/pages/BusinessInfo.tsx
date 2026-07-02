import React from 'react';
import { businessInfo } from '../data/staticBusinessInfo';
import { Lightbulb, TrendingUp, Megaphone, ShieldCheck, Rocket, Briefcase, Users } from 'lucide-react';

const BusinessInfo: React.FC = () => {
  const icons = [
    <Briefcase className="w-6 h-6" />,
    <Lightbulb className="w-6 h-6" />,
    <Users className="w-6 h-6" />,
    <AlertCircle className="w-6 h-6" />,
    <ShieldCheck className="w-6 h-6" />,
    <TrendingUp className="w-6 h-6" />,
    <Megaphone className="w-6 h-6" />
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-black text-gray-900 mb-6">Business Model Canvas</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Deep dive into the entrepreneurship project and commercial feasibility of Campus BookHub.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {businessInfo.map((info, index) => (
          <div key={info.title} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                {icons[index] || <Rocket className="w-6 h-6" />}
              </div>
              <h3 className="text-xl font-black text-gray-900">{info.title}</h3>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">{info.value}</p>
          </div>
        ))}
      </div>

      {/* Startup Cost Estimate */}
      <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 text-white mb-20">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-black mb-8">Startup Cost <span className="text-blue-500">Estimate</span></h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Our initial investment is focused on digital presence and campus awareness. Being a student-led project, labor costs are minimized.
            </p>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-4 border-b border-gray-800">
                <span className="font-bold text-gray-300">Domain & Hosting (1 Year)</span>
                <span className="font-black text-xl">Rs. 15,000</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gray-800">
                <span className="font-bold text-gray-300">Marketing Materials (Posters/Ads)</span>
                <span className="font-black text-xl">Rs. 10,000</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gray-800">
                <span className="font-bold text-gray-300">Contingency Fund</span>
                <span className="font-black text-xl">Rs. 5,000</span>
              </div>
              <div className="flex justify-between items-center pt-6">
                <span className="text-xl font-black text-blue-500 uppercase tracking-widest">Total Initial Cost</span>
                <span className="text-3xl font-black text-white">Rs. 30,000</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="bg-gray-800 p-8 rounded-3xl text-center">
                <h4 className="text-blue-500 text-3xl font-black mb-2">8%</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Commission</p>
              </div>
              <div className="bg-gray-800 p-8 rounded-3xl text-center">
                <h4 className="text-green-500 text-3xl font-black mb-2">0%</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Listing Fee</p>
              </div>
              <div className="bg-gray-800 p-8 rounded-3xl text-center">
                <h4 className="text-orange-500 text-3xl font-black mb-2">24/7</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Support</p>
              </div>
              <div className="bg-gray-800 p-8 rounded-3xl text-center">
                <h4 className="text-purple-500 text-3xl font-black mb-2">Free</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Registration</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SWOT Analysis */}
      <div>
        <h2 className="text-3xl font-black text-gray-900 mb-12 text-center italic">"Sustainable Growth through Student Community"</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
            <h4 className="font-black text-green-700 mb-3 uppercase tracking-wider text-xs">Strengths</h4>
            <ul className="text-sm text-green-800 space-y-2 list-disc ml-4">
              <li>Low operational cost</li>
              <li>Niche target market</li>
              <li>High student trust</li>
            </ul>
          </div>
          <div className="bg-red-50 p-6 rounded-3xl border border-red-100">
            <h4 className="font-black text-red-700 mb-3 uppercase tracking-wider text-xs">Weaknesses</h4>
            <ul className="text-sm text-red-800 space-y-2 list-disc ml-4">
              <li>Limited to campus area</li>
              <li>Seasonal sales cycles</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
            <h4 className="font-black text-blue-700 mb-3 uppercase tracking-wider text-xs">Opportunities</h4>
            <ul className="text-sm text-blue-800 space-y-2 list-disc ml-4">
              <li>Expansion to other universities</li>
              <li>Stationery/Notes integration</li>
            </ul>
          </div>
          <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100">
            <h4 className="font-black text-orange-700 mb-3 uppercase tracking-wider text-xs">Threats</h4>
            <ul className="text-sm text-orange-800 space-y-2 list-disc ml-4">
              <li>PDF/Ebook adoption</li>
              <li>New campus competitors</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add missing AlertCircle import
import { AlertCircle } from 'lucide-react';

export default BusinessInfo;
