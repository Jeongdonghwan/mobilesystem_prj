import { useEffect, useState } from 'react'

// 시안 A 히어로: 가운데 정렬 + 아래 지표 바 + 양옆 유리 카드
function HeroBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToInquiry = () => {
    document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const stats = [
    { number: '12,765', label: '누적 고객사' },
    { number: '98%', label: '고객 만족도' },
    { number: '10년+', label: '업계 경험' },
    { number: '24h', label: '빠른 응대' },
  ]

  const partners = [
    '스마트스토어', '쿠팡', '네이버 플레이스', '카카오',
    '구글 애드', '메타', '당근마켓', '오늘의집'
  ]

  return (
    <section className="relative min-h-[min(100vh,1100px)] flex items-center overflow-hidden">
      {/* 배경: 사진 + 네이비 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50 via-white to-primary-100" />
      <img src="/images/hero.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.07]" />

      {/* 양옆 유리 카드 (넓은 화면) */}
      <div className="hidden xl:block absolute left-[4%] top-[30%] w-64 -rotate-3 bg-white shadow-strong border border-gray-100 rounded-2xl p-5" aria-hidden="true">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center text-white text-xl font-extrabold">N</div>
          <div className="flex-1">
            <p className="text-gray-900 font-bold">우리동네 맛집</p>
            <p className="text-yellow-400 text-sm font-bold">★★★★★ <span className="text-gray-600">4.9</span></p>
          </div>
        </div>
        <p className="mt-4 inline-block text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded">플레이스 노출 1위</p>
      </div>
      <div className="hidden xl:block absolute right-[4%] top-[42%] w-72 rotate-3 bg-white shadow-strong border border-gray-100 rounded-2xl p-5" aria-hidden="true">
        <div className="flex items-center justify-between mb-2">
          <p className="text-gray-900 font-bold">이번 달 방문자</p>
          <p className="text-primary-600 font-extrabold text-lg">+128%</p>
        </div>
        <svg viewBox="0 0 320 70" className="w-full" fill="none">
          <path d="M4 58 L70 44 L130 52 L210 26 L312 12" stroke="#0f5aa8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="312" cy="12" r="6" fill="#38bdf2" />
        </svg>
      </div>

      {/* 콘텐츠 */}
      <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32 md:pt-36 md:pb-40">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* 배지 */}
          <div className="inline-flex items-center gap-2 bg-white shadow-sm px-4 py-2 rounded-full mb-7 border border-primary-100">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-gray-700 text-sm font-medium">현재 무료 상담 진행중</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-7 leading-tight">
            온라인 마케팅의{' '}
            <span className="relative inline-block whitespace-nowrap">
              <span className="gradient-text">새로운 기준</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 10C50 3 150 3 298 10" stroke="#38bdf2" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            스마트스토어, 쿠팡, 플레이스, 검색광고, 리뷰 마케팅까지<br className="hidden sm:block" />
            <strong className="text-gray-900">10년 경력 전문가</strong>가 직접 운영하는 맞춤형 솔루션
          </p>

          {/* CTA 버튼 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <button
              onClick={scrollToInquiry}
              className="group bg-primary-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-glow transition-all duration-300 flex items-center justify-center gap-2"
            >
              무료 상담 신청하기
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <a
              href="#services"
              className="group border-2 border-primary-200 text-primary-700 bg-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-50 hover:border-primary-300 transition-all duration-300 flex items-center justify-center gap-2"
            >
              서비스 알아보기
              <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

          {/* 지표 바 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 bg-white shadow-strong border border-gray-100 rounded-2xl divide-x divide-gray-100">
            {stats.map((stat) => (
              <div key={stat.label} className="py-6 px-3">
                <div className="text-2xl sm:text-4xl font-bold text-primary-700 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 파트너 로고 롤링 배너 */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/70 backdrop-blur-sm border-t border-gray-200 py-4 z-20">
        <div className="marquee-container">
          <div className="marquee-content">
            {[...partners, ...partners].map((partner, index) => (
              <div key={index} className="inline-flex items-center mx-8 text-gray-500 font-medium">
                <span className="w-2 h-2 bg-primary-300 rounded-full mr-3" />
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
