import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { useEffect, useRef } from 'react'
import { Icon } from '../icons'

// 시안 A 서비스 섹션: 밝은 바탕 + 8개 서비스 카드(아이콘·설명·핵심 항목 3개)
function ServiceCards() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = sectionRef.current?.querySelectorAll('.scroll-animate')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="section-padding bg-gray-50 relative overflow-hidden" ref={sectionRef}>
      <div className="container-custom">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <span className="badge-primary mb-4">SERVICES</span>
          <h2 className="section-title">
            <span className="gradient-text">전문 서비스</span>로
            <br className="sm:hidden" /> 비즈니스를 성장시키세요
          </h2>
          <p className="section-subtitle">
            10년 경력의 마케팅 전문가가 귀사의 매출 성장을 책임집니다
          </p>
        </div>

        {/* 서비스 카드 8개 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <Link
              key={service.id}
              to={service.path}
              className="scroll-animate group relative flex flex-col bg-white rounded-2xl border border-gray-200 p-7 overflow-hidden hover:border-primary-300 hover:shadow-strong hover:-translate-y-1.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-400"
              style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
            >
              {/* 위쪽 색 띠 */}
              <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.color} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500`} />

              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                  <Icon name={service.icon} className="w-7 h-7 text-white" />
                </div>
                <span className="text-3xl font-heading font-bold text-gray-200 group-hover:text-primary-200 transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                {service.shortDesc}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.slice(0, 3).map((feature) => (
                  <li key={feature.title} className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature.title}
                  </li>
                ))}
              </ul>

              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-primary-600">
                자세히 보기
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        {/* 하단 CTA */}
        <div className="scroll-animate mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 gradient-bg rounded-2xl px-8 py-8 md:px-12">
          <div className="text-center sm:text-left">
            <p className="text-white text-xl md:text-2xl font-bold mb-1">어떤 서비스가 필요한지 모르시겠나요?</p>
            <p className="text-white/80">상황을 말씀해 주시면 맞는 서비스를 골라 드립니다</p>
          </div>
          <a
            href="#inquiry-form"
            className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-strong hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
          >
            무료 컨설팅 받기
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default ServiceCards
