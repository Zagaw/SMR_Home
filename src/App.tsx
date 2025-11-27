import React from 'react';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 sm:p-6 lg:p-8">
      {/* Main container */}
      <div className="max-w-7xl mx-auto">
        
        {/* Enhanced Header */}
        <header className="mb-12 sm:mb-16 lg:mb-20 text-center">
          <div className="inline-block relative">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              SMR Nexus Powering Yangon
            </h1>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-slate-400 mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Showcasing innovative projects with cutting-edge design and functionality
          </p>
        </header>

        {/* Row 1: Image with glass overlay text beside it */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20">
          
          {/* Left - Enhanced Main Image Container */}
          <div className="relative group">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl h-64 sm:h-72 lg:h-80 xl:h-96 transition-all duration-500 group-hover:scale-[1.02]">
              <img 
                src="public/photo_2025-11-27_23-13-38.jpg"
                alt="Main project showcase"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent"></div>
            </div>
            {/* Floating badge */}
            <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 border border-white/20">
              <span className="text-xs font-medium text-white">Featured</span>
            </div>
          </div>
          
          {/* Right - Enhanced Glass Overlay Text */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/10 shadow-2xl h-64 sm:h-72 lg:h-80 xl:h-96 flex flex-col justify-center relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 animate-pulse"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-400 font-medium">Active Project</span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
                Small Modular Reactor
              </h3>
              <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed">
                SMRs are compact nuclear reactors that can supply reliable electricity to Myanmar’s remote and developing areas.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Enhanced Project Description */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/10 shadow-2xl mb-12 sm:mb-16 lg:mb-20 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-purple-900/10"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Why we chose Mayanchaung as SMR Reactor location
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3 group">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg flex-1">
                    The reactor location is 82 miles away from the Hlawcar Power Station, ensuring a safe and sufficient distance from major power infrastructure.
                  </p>
                </div>
                <div className="flex items-start gap-3 group">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg flex-1">
                    It is situated 5 miles from the Sittaung River, providing proximity to an important natural water source.
                  </p>
                </div>
                <div className="flex items-start gap-3 group">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg flex-1">
                    The site is also 5 miles from the Sittaung Bridge, offering convenient access to transportation routes.
                  </p>
                </div>
              </div>
              
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3 group">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg flex-1">
                    The area has good transportation connectivity, supporting easy movement of materials and personnel.
                  </p>
                </div>
                <div className="flex items-start gap-3 group">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg flex-1">
                    The reactor sits at an elevation of 10 meters above sea level, reducing risks from flooding.
                  </p>
                </div>
                <div className="flex items-start gap-3 group">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg flex-1">
                    It is located 18 miles from the Bay, ensuring additional environmental safety while maintaining coastal accessibility
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Enhanced Image and Map Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          
          {/* Left - Enhanced Additional Image */}
          <div className="group">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl h-64 sm:h-72 lg:h-80 xl:h-96 transition-all duration-500 group-hover:scale-[1.02]">
              <img 
                src="public/photo_2025-11-27_23-13-26.jpg" 
                alt="Research documentation"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
              
              {/* Enhanced overlay */}
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20 transition-all duration-300 group-hover:bg-white/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                  <p className="text-xs sm:text-sm font-medium text-white">Research Documentation</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right - Enhanced Map Screenshot */}
          <div className="group">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl h-64 sm:h-72 lg:h-80 xl:h-96 transition-all duration-500 group-hover:scale-[1.02]">
              <img 
                src="public/smr_hall.jpg" 
                alt="Geographical mapping"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
              
              {/* Top overlay */}
              <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20 transition-all duration-300 group-hover:bg-white/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-xs sm:text-sm font-medium text-white">Interactive Map</p>
                </div>
              </div>
              
              {/* Bottom overlay */}
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20 transition-all duration-300 group-hover:bg-white/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <p className="text-xs sm:text-sm font-medium text-white">Topographic Analysis</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 sm:mt-16 lg:mt-20 text-center">
          <div className="border-t border-slate-700/50 pt-8">
            <p className="text-slate-500 text-sm">
              © 2024 Project Showcase. All rights reserved.
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default App;