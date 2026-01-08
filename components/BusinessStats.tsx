
import React, { useEffect, useState, useRef } from 'react';

const stats = [
  {
    label: "Global Reach",
    value: "90",
    suffix: "%",
    description: "of internet users reached via Google Display Network.",
    percentage: 90
  },
  {
    label: "Average ROI",
    value: "200",
    suffix: "%",
    description: "return on spend for well-managed Google Ads accounts.",
    percentage: 75 
  },
  {
    label: "Speed Index",
    value: "75",
    suffix: "%",
    description: "faster load times compared to standard CMS templates.",
    percentage: 85
  },
  {
    label: "Conversion",
    value: "60",
    suffix: "%",
    description: "increase in lead capture with bespoke UX engineering.",
    percentage: 60
  }
];

const StatCircle: React.FC<{ stat: typeof stats[0], isVisible: boolean }> = ({ stat, isVisible }) => {
  const [count, setCount] = useState(0);
  const duration = 2000; // ms

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = parseInt(stat.value);
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isVisible, stat.value]);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = isVisible 
    ? circumference - (stat.percentage / 100) * circumference 
    : circumference;

  return (
    <div className="flex flex-col items-center group">
      <div className="relative w-32 h-32 md:w-44 md:h-44 mb-8">
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="white"
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-[2000ms] ease-out"
            style={{
              filter: isVisible ? 'drop-shadow(0 0 12px rgba(255,255,255,0.4))' : 'none'
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl md:text-4xl font-outfit font-black tracking-tighter">
            {isVisible ? count : 0}{stat.suffix}
          </span>
        </div>
      </div>

      <div className={`text-center max-w-[180px] transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3">{stat.label}</h3>
        <p className="text-gray-500 text-[11px] leading-relaxed uppercase tracking-wider">{stat.description}</p>
      </div>
    </div>
  );
};

const BusinessStats: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-black relative overflow-hidden">
      {/* Subtle background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/[0.01] blur-[120px] rounded-full -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded mb-4">
             <span className="text-gray-500 font-bold tracking-[0.4em] text-[9px] uppercase">Market Intelligence</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-outfit font-bold uppercase tracking-tight mb-6">
            The <span className="text-gray-600">Performance</span> Gap
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-light">
            Empirical evidence demonstrating the exponential leverage of high-performance digital infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatCircle key={index} stat={stat} isVisible={isVisible} />
          ))}
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-3 opacity-30">
                <i className="fa-solid fa-microchip text-[10px]"></i>
                <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Neural Data Analysis Active</span>
            </div>
            <div className="flex items-center space-x-6">
                <p className="text-[9px] text-gray-700 font-bold uppercase tracking-widest">Global Benchmarks 2024</p>
                <div className="w-px h-4 bg-white/10"></div>
                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Confidential Reporting</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessStats;
