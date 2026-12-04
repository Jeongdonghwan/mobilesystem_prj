import { useEffect, useRef } from 'react'

// 컨테이너 안의 .scroll-animate 요소가 화면에 들어오면 .visible 을 붙인다
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.scroll-animate').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}
