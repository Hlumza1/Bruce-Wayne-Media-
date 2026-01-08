
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { month: 'Jan', revenue: 4000, roas: 1.2 },
  { month: 'Feb', revenue: 6500, roas: 1.8 },
  { month: 'Mar', revenue: 12000, roas: 2.5 },
  { month: 'Apr', revenue: 21000, roas: 3.1 },
  { month: 'May', revenue: 38000, roas: 3.8 },
  { month: 'Jun', revenue: 52000, roas: 4.4 },
];

const ResultsChart: React.FC = () => {
  return (
    <section id="results" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <span className="text-purple-400 font-bold tracking-widest text-xs uppercase mb-4 block">Proven Performance</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold">Scaling with Precision</h2>
          </div>
          <div className="flex gap-4">
             <div className="glass px-6 py-4 rounded-2xl">
                <p className="text-gray-500 text-xs uppercase font-bold mb-1">Avg. ROAS</p>
                <p className="text-2xl font-bold text-white">4.2x</p>
             </div>
             <div className="glass px-6 py-4 rounded-2xl">
                <p className="text-gray-500 text-xs uppercase font-bold mb-1">Growth Index</p>
                <p className="text-2xl font-bold text-blue-400">+340%</p>
             </div>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl h-[400px] border border-white/5">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#666', fontSize: 12}}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#666', fontSize: 12}}
              />
              <Tooltip 
                contentStyle={{backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px'}}
                itemStyle={{color: '#60a5fa'}}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#60a5fa" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <p className="mt-8 text-center text-gray-500 text-sm">
          *Aggregated data from our top 50 performing clients in Q1-Q2 2024.
        </p>
      </div>
    </section>
  );
};

export default ResultsChart;
