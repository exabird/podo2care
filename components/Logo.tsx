interface LogoProps {
  className?: string
  variant?: 'full' | 'icon'
  theme?: 'light' | 'dark'
}

export default function Logo({ className = '', variant = 'full', theme = 'light' }: LogoProps) {
  const textColor = theme === 'light' ? 'text-forest' : 'text-white'
  const accentColor = theme === 'light' ? 'text-sage-600' : 'text-sage-400'
  
  if (variant === 'icon') {
    return (
      <svg 
        viewBox="0 0 48 48" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`${className}`}
      >
        {/* Foot silhouette with modern geometric style */}
        <circle cx="24" cy="24" r="22" className="fill-sage-600" />
        <path 
          d="M28 12c-2 0-4 2-4 4v14c0 4 2 8 6 8s6-4 6-8c0-6-4-10-6-14-1-2-1-4-2-4z" 
          className="fill-white/90"
        />
        <circle cx="20" cy="14" r="3" className="fill-white/70" />
        <circle cx="15" cy="18" r="2.5" className="fill-white/70" />
        <circle cx="12" cy="24" r="2" className="fill-white/70" />
        <circle cx="13" cy="30" r="1.5" className="fill-white/70" />
      </svg>
    )
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Logo Icon */}
      <svg 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
      >
        <rect rx="12" className="fill-sage-600 w-full h-full" />
        {/* Stylized foot print */}
        <path 
          d="M24 10c-1.5 0-3 1.5-3 3v10c0 3 1.5 6 4.5 6s4.5-3 4.5-6c0-4.5-3-7.5-4.5-10.5-.75-1.5-.75-2.5-1.5-2.5z" 
          className="fill-white/90"
        />
        <ellipse cx="18" cy="12" rx="2.2" ry="2" className="fill-white/70" />
        <ellipse cx="14" cy="15.5" rx="1.8" ry="1.6" className="fill-white/70" />
        <ellipse cx="11.5" cy="20" rx="1.5" ry="1.3" className="fill-white/70" />
        <ellipse cx="12" cy="24.5" rx="1.2" ry="1" className="fill-white/70" />
      </svg>
      
      {/* Logo Text with modern typography */}
      <span className={`font-display text-2xl font-semibold tracking-tight ${textColor}`}>
        Podo<span className={accentColor}>2</span>Care
      </span>
    </div>
  )
}



