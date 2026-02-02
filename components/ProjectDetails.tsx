
import React from 'react';
import { Users, GraduationCap, FileText, Info } from 'lucide-react';

const ProjectDetails: React.FC = () => {
  const team = [
    { name: "KISHORE S", id: "620122243020", role: "Team Lead" },
    { name: "JAGAN R", id: "620122243018", role: "Team Member" },
    { name: "MOHAMMED AJMAL A", id: "620122243026", role: "Team Member" },
    { name: "NARESH KUMAR V", id: "620122243032", role: "Team Member" },
  ];

  return (
    <div className="space-y-12 max-w-5xl">
      <section className="space-y-4">
        <h2 className="text-4xl font-black text-slate-900 leading-tight">
          Eco-guard AI: Artificial Intelligence for Sustainable Waste Management
        </h2>
        <div className="flex items-center gap-2 text-emerald-600 font-bold">
          <GraduationCap size={20} />
          <span>Guide: Mr. G. AROCKIANATHAN</span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4 text-emerald-600">
              <FileText size={24} />
              <h3 className="text-xl font-bold">Abstract</h3>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              The rapid increase in urban population and industrial activities has led to a significant rise in solid waste generation, making efficient waste management a critical challenge. Conventional waste management systems rely on manual segregation and fixed collection schedules, which result in inefficient recycling, increased operational costs, environmental pollution, and health risks.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg mt-4">
              To address these issues, this project proposes an Artificial Intelligence–based Waste Management System that integrates Computer Vision, Machine Learning, and Internet of Things (IoT) technologies.
            </p>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6 text-emerald-600">
              <Info size={24} />
              <h3 className="text-xl font-bold">Problem Statement</h3>
            </div>
            <div className="space-y-4 text-slate-600">
              <p>Existing systems primarily rely on manual waste segregation which are inefficient and prone to human error. Improper segregation reduces recycling efficiency and leads to increased environmental pollution.</p>
              <p>Furthermore, the absence of real-time monitoring mechanisms often results in overflowing waste bins, unhygienic conditions, and health risks for workers.</p>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Users size={24} className="text-emerald-400" />
              <h3 className="text-xl font-bold">Team Members</h3>
            </div>
            <div className="space-y-6">
              {team.map((member) => (
                <div key={member.id} className="border-l-2 border-emerald-500/30 pl-4 py-1">
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">{member.role}</p>
                  <h4 className="font-bold text-lg">{member.name}</h4>
                  <p className="text-sm text-slate-400">{member.id}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
            <h3 className="font-bold text-emerald-900 mb-4">Project Domains</h3>
            <ul className="space-y-2 text-sm text-emerald-800">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> AI & Deep Learning</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Computer Vision</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Internet of Things (IoT)</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Green Technology</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
