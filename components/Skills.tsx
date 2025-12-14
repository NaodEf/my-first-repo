import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { SectionId, SkillData } from '../types';

const data: SkillData[] = [
  { subject: 'Python', proficiency: 85, fullMark: 100 },
  { subject: 'C++', proficiency: 75, fullMark: 100 },
  { subject: 'HTML/CSS', proficiency: 80, fullMark: 100 },
  { subject: 'Problem Solving', proficiency: 90, fullMark: 100 },
  { subject: 'Data Science', proficiency: 60, fullMark: 100 },
  { subject: 'AI Concepts', proficiency: 65, fullMark: 100 },
];

const Skills: React.FC = () => {
  return (
    <section id={SectionId.SKILLS} className="py-20 bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Technical Skills</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            My technical arsenal is growing every day. Here is a snapshot of my current proficiency in key areas of Computer Science.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          {/* Chart */}
          <div className="w-full lg:w-1/2 h-80 sm:h-96">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Proficiency"
                  dataKey="proficiency"
                  stroke="#38bdf8"
                  strokeWidth={2}
                  fill="#38bdf8"
                  fillOpacity={0.4}
                />
                <Legend wrapperStyle={{ color: '#cbd5e1' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* List View */}
          <div className="w-full lg:w-1/2 space-y-6">
            {data.map((skill) => (
              <div key={skill.subject}>
                <div className="flex justify-between mb-1">
                  <span className="text-white font-medium">{skill.subject}</span>
                  <span className="text-accent">{skill.proficiency}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5">
                  <div 
                    className="bg-accent h-2.5 rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: `${skill.proficiency}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;