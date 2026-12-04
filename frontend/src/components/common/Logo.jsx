import { Link } from 'react-router-dom'

function Logo({ className = '', size = 'default', white = false }) {
  const sizeClasses = {
    small: 'h-12',
    default: 'h-9 md:h-11',
    large: 'h-20'
  }

  return (
    <Link to="/" className={`inline-block ${className}`}>
      <img
        src={white ? '/images/logo-white.png' : '/images/logo.png'}
        alt="(주)모바일시스템"
        className={`${sizeClasses[size]} w-auto object-contain`}
      />
    </Link>
  )
}

export default Logo
