import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <div className="w-full py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          <div 
            className="rounded-lg p-6 shadow-lg relative overflow-hidden flex flex-col items-center justify-center"
            style={{
              width: '708px',
              height: '250px'
            }}
          >
            <div 
              className="absolute inset-0 rounded-lg"
              style={{
                background: `linear-gradient(135deg, rgba(99, 46, 227, 1) 0%, rgba(99, 46, 227, 1) 100%)`
              }}
            ></div>
            <div className="text-white/90 font-medium relative z-10 text-center mb-2">
              In Progress
            </div>
            <div className="text-3xl md:text-4xl font-bold text-white relative z-10 text-center">
              {inProgressCount}
            </div>
          </div>
          
          <div 
            className="rounded-lg p-6 shadow-lg border relative overflow-hidden flex flex-col items-center justify-center"
            style={{
              width: '708px',
              height: '250px'
            }}
          >
            <div 
              className="absolute inset-0 rounded-lg"
              style={{
                background: `linear-gradient(135deg, #54CF68 0%, #00827A 100%)`
              }}
            ></div>
            <div className="text-white/90 font-medium relative z-10 text-center mb-2">
              Resolved
            </div>
            <div className="text-3xl md:text-4xl font-bold text-white relative z-10 text-center">
              {resolvedCount}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;