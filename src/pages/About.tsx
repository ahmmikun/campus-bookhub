import React from 'react';
import { BookOpen, Code2, Layers, Cpu, Database, Layout, Globe, Smartphone, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-16">
        <div className="w-20 h-20 bg-blue-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-white shadow-xl shadow-blue-200">
          <BookOpen className="w-10 h-10" />
        </div>
        <h1 className="text-5xl font-black text-gray-900 mb-6">About the Project</h1>
        <p className="text-xl text-gray-500 leading-relaxed">
          Campus BookHub is a university demo project built for the <span className="font-bold text-gray-900">Entrepreneurship</span> course.
          It demonstrates a peer-to-peer marketplace model for students.
        </p>
      </div>

      <div className="space-y-12 mb-20">
        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
            <Layout className="text-blue-600 w-6 h-6" />
            Project Objectives
          </h2>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm leading-relaxed text-gray-600 space-y-4">
            <p>1. Facilitate a cost-effective way for students to acquire academic resources.</p>
            <p>2. Provide a platform for students to monetize their used books after the semester ends.</p>
            <p>3. Promote sustainability and recycling within the university ecosystem.</p>
            <p>4. Implement a functional business model with a revenue stream (8% commission).</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
            <Cpu className="text-orange-600 w-6 h-6" />
            Tech Stack & APIs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Frontend</h4>
                <p className="text-sm text-gray-500">React 19, Vite, TypeScript, Tailwind CSS</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Storage</h4>
                <p className="text-sm text-gray-500">Browser LocalStorage (No DB/Backend)</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Book Data</h4>
                <p className="text-sm text-gray-500">Open Library API</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">UI Icons</h4>
                <p className="text-sm text-gray-500">Lucide React</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-50 p-12 rounded-[3rem] border border-blue-100">
          <h2 className="text-2xl font-black text-blue-900 mb-6 flex items-center gap-3">
            <Smartphone className="w-6 h-6" />
            Important Note
          </h2>
          <p className="text-blue-800 leading-relaxed mb-6">
            This project is strictly for demonstration purposes. It does not handle real payments, user authentication, or server-side data persistence. All data entered is stored locally in your browser's memory.
          </p>
          <div className="flex items-center gap-2 text-blue-900 font-black">
            <Heart className="w-5 h-5 fill-blue-900" />
            Built with Passion for University Excellence
          </div>
        </section>
      </div>

      <div className="text-center text-gray-400 text-sm">
        <p>© 2026 Campus BookHub Project Team</p>
        <p>Faculty of Management Sciences / Computer Science</p>
      </div>
    </div>
  );
};

export default About;
