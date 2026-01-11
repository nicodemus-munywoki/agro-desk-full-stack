import { useState, useEffect } from 'react';

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Use requestAnimationFrame to avoid synchronous state update
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className='min-h-screen bg-linear-to-br from-emerald-50 via-white to-green-50 overflow-hidden'>
      {/* Animated Background Elements */}
      <div className='absolute inset-0 overflow-hidden'>
        {/* Floating leaves */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className='absolute text-emerald-200/40'
            style={{
              left: `${(i * 15) % 100}%`,
              top: `${(i * 20) % 100}%`,
              animation: `float ${15 + (i % 10)}s infinite ease-in-out ${i}s`,
              fontSize: `${20 + (i % 20)}px`,
            }}
          >
            🍃
          </div>
        ))}

        {/* Animated circles */}
        <div className='absolute top-1/4 -left-24 w-96 h-96 bg-emerald-100/30 rounded-full animate-pulse'></div>
        <div className='absolute bottom-1/4 -right-24 w-96 h-96 bg-green-100/30 rounded-full animate-pulse delay-1000'></div>
      </div>

      <div className='relative z-10 container mx-auto px-4 h-screen flex flex-col lg:flex-row items-center justify-between'>
        {/* Left Content - Start hidden, animate in */}
        <div
          className={`flex-1 max-w-2xl transition-all duration-1000 delay-200 ${
            isVisible
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-10'
          }`}
        >
          {/* Logo */}
          <div className='flex items-center gap-3 mb-8'>
            <div className='relative'>
              <div className='w-12 h-12 bg-linear-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center transform rotate-12'>
                <svg
                  className='w-6 h-6 text-white'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4'
                  />
                </svg>
              </div>
              <div className='absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-ping opacity-75'></div>
            </div>
            <span className='text-3xl font-bold bg-linear-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent'>
              AgroDesk
            </span>
          </div>

          {/* Main Content */}
          <h1 className='text-5xl md:text-6xl font-bold mb-6 leading-tight'>
            Grow Your Farm
            <br />
            <span className='bg-linear-to-r from-emerald-600 via-green-600 to-emerald-700 bg-clip-text text-transparent'>
              Smarter, Not Harder
            </span>
          </h1>

          <p className='text-xl text-gray-600 mb-8 leading-relaxed'>
            Transform your agricultural operations with our intelligent
            platform. Monitor crops, optimize resources, and increase yields
            with real-time insights and AI-powered recommendations.
          </p>

          {/* CTA Buttons */}
          <div className='flex flex-col sm:flex-row gap-4 mb-12'>
            <a
              href='/auth'
              className='group relative px-8 py-4 bg-linear-to-r from-emerald-600 to-green-600 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-emerald-200 transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02]'
            >
              <span className='relative z-10 flex items-center justify-center gap-2'>
                Start Free Trial
                <svg
                  className='w-5 h-5 group-hover:translate-x-1 transition-transform'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M13 7l5 5m0 0l-5 5m5-5H6'
                  />
                </svg>
              </span>
              <div className='absolute inset-0 bg-linear-to-r from-emerald-500 to-green-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            </a>

            <a
              href='/demo'
              className='px-8 py-4 border-2 border-emerald-200 text-emerald-700 font-medium rounded-2xl hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 flex items-center justify-center gap-2'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z'
                />
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                />
              </svg>
              Watch Demo
            </a>
          </div>

          {/* Stats */}
          <div className='flex flex-wrap gap-8'>
            {[
              { value: '10K+', label: 'Farms Using' },
              { value: '30%', label: 'Avg. Yield Increase' },
              { value: '24/7', label: 'Monitoring' },
            ].map((stat, index) => (
              <div key={index} className='text-center'>
                <div className='text-3xl font-bold text-emerald-700'>
                  {stat.value}
                </div>
                <div className='text-sm text-gray-500'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Graphic */}
        <div
          className={`flex-1 relative h-full transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}
        >
          <div className='relative h-full flex items-center justify-center'>
            {/* Main Illustration */}
            <div className='relative w-full max-w-lg'>
              {/* Farm Dashboard Graphic */}
              <div className='relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl shadow-emerald-100/50 border border-emerald-100 transform rotate-3 hover:rotate-0 transition-transform duration-500'>
                {/* Dashboard Header */}
                <div className='flex items-center gap-3 mb-6'>
                  <div className='w-3 h-3 bg-red-400 rounded-full'></div>
                  <div className='w-3 h-3 bg-yellow-400 rounded-full'></div>
                  <div className='w-3 h-3 bg-green-400 rounded-full'></div>
                  <div className='flex-1 h-2 bg-emerald-100 rounded-full'></div>
                </div>

                {/* Dashboard Content */}
                <div className='grid grid-cols-2 gap-4 mb-6'>
                  {[
                    { color: 'bg-emerald-400', text: 'Soil Health 92%' },
                    { color: 'bg-green-400', text: 'Irrigation 78%' },
                    { color: 'bg-yellow-400', text: 'Growth Stage 65%' },
                    { color: 'bg-blue-400', text: 'Weather Optimal' },
                  ].map((item, i) => (
                    <div key={i} className='bg-emerald-50 rounded-xl p-4'>
                      <div
                        className={`${item.color} w-8 h-8 rounded-lg mb-2`}
                      ></div>
                      <div className='text-sm font-medium text-gray-700'>
                        {item.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart Visualization */}
                <div className='space-y-3'>
                  <div className='flex items-center justify-between'>
                    <div className='text-sm font-medium text-gray-600'>
                      Crop Growth Progress
                    </div>
                    <div className='text-sm text-emerald-600 font-semibold'>
                      ↑ 24%
                    </div>
                  </div>
                  <div className='h-2 bg-emerald-100 rounded-full overflow-hidden'>
                    <div className='h-full bg-linear-to-r from-emerald-400 to-green-400 rounded-full w-3/4'></div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className='absolute -top-6 -left-6 w-24 h-24 bg-linear-to-br from-emerald-100 to-green-100 rounded-2xl rotate-12 shadow-lg'></div>
              <div className='absolute -bottom-6 -right-6 w-20 h-20 bg-linear-to-br from-yellow-100 to-amber-100 rounded-2xl -rotate-12 shadow-lg'></div>

              {/* Animated Icons */}
              <div className='absolute top-10 -right-10'>
                <div className='w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center'>
                  <div className='text-2xl'>🌱</div>
                </div>
              </div>

              <div className='absolute bottom-20 -left-10'>
                <div className='w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center'>
                  <div className='text-xl'>💧</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Arrow */}
      <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2'>
        <div className='w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-emerald-100'>
          <svg
            className='w-5 h-5 text-emerald-600'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M19 14l-7 7m0 0l-7-7m7 7V3'
            />
          </svg>
        </div>
      </div>

      {/* Add custom animations to Tailwind config or global CSS */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
      `}</style>
    </div>
  );
}
