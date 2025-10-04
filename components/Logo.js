import Link from 'next/link';

export default function Logo({ className = '' }) {
  return (
    <Link href="/" className={`flex items-center gap-2 group ${className}`}>
      {/* Logo Icon */}
      <div className="relative">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg transition-transform duration-300 group-hover:scale-110">
          <svg
            className="w-6 h-6 text-white"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Abstract "A" shape with modern tech aesthetic */}
            <path
              d="M12 2L3 7V17L12 22L21 17V7L12 2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 8V16M8 12H16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {/* Subtle glow effect */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-50 -z-10"></div>
      </div>

      {/* Logo Text */}
      <div className="flex flex-col leading-none">
        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          AmatechXoft
        </span>
        <span className="text-[10px] text-slate-500 tracking-wider">
          SOFTWARE SOLUTIONS
        </span>
      </div>
    </Link>
  );
}
