import { Link } from 'react-router-dom'
import { services, processSteps, whyUsReasons } from '../data/services'
import { Icon } from '../components/icons'
import { stats, channels, serviceEn, PHONE, EMAIL } from '../data/home'
import InquiryForm from '../components/common/InquiryForm'
import FloatingCTA from '../components/common/FloatingCTA'
import { useSEO } from '../hooks/useSEO'
import { useReveal } from '../hooks/useReveal'

// 시안 C: 흰 바탕 + 연한 하늘색 띠 + 굵은 헤드라인 + 파란 알약 버튼 (참고: e-noble.kr)

const faqs = services.slice(0, 5).map((s) => ({ tag: s.title, ...s.faq[s.faq.length - 1] }))

const Eyebrow = ({ children }) => (
  <p className="text-sm font-bold tracking-[0.2em] text-primary-600 mb-4">{children}</p>
)

function HomeC() {
  useSEO({
    title: '(주)모바일시스템 | 스마트스토어, 쿠팡, 플레이스 마케팅 전문',
    description: '김포마케팅회사 모바일시스템 - 스마트스토어, 쿠팡, 플레이스, 블로그, 유튜브, 인스타그램 마케팅 전문 대행사. 10년 경력 전문가가 직접 관리하는 맞춤형 마케팅 솔루션으로 매출 성장을 경험하세요.',
    path: '/',
  })
  const ref = useReveal()

  return (
    <div ref={ref} className="bg-white text-gray-900 overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-[min(100vh,1000px)] flex items-end overflow-hidden">
        <img src="/images/hero-city.jpg" alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/75 to-white/40" />
        <div className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full bg-primary-500/25 blur-[140px]" />

        <div className="relative container-custom w-full pt-40 pb-28 animate-fade-in-up">
          <h1>
            <span className="block font-heading font-extrabold tracking-tight leading-none text-[11vw] sm:text-6xl lg:text-[86px]">
              HI! WE ARE MS
            </span>
            <span className="block mt-6 text-xl md:text-2xl font-semibold text-primary-600">온라인 마케팅의 새로운 기준, 모바일시스템</span>
          </h1>
          <p className="mt-3 text-xl md:text-2xl font-extrabold">감으로 운영하는 마케팅은 성과를 만들 수 없습니다</p>
          <p className="mt-6 text-gray-600 leading-loose max-w-xl">
            모바일시스템은 현재 상황을 분석하고 경쟁사를 이해한 후 시작합니다.<br className="hidden sm:block" />
            10년 경력 전문가가 데이터를 읽고 전략을 세워 직접 운영합니다.
          </p>
          <p className="mt-6 text-gray-600">스마트스토어 · 쿠팡 · 플레이스 · 검색광고 · 리뷰, 시작부터 성과까지 함께합니다.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#inquiry-form" className="c-pill bg-primary-500 hover:bg-primary-400 text-white">무료 상담 신청</a>
            <a href="#services" className="c-pill border border-gray-300 bg-white hover:bg-gray-100 text-gray-900">서비스 보기</a>
          </div>
        </div>
        <span className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.5em] text-gray-400">SCROLL</span>
      </section>

      {/* STATEMENT */}
      <section className="container-custom py-28 md:py-40">
        <div className="scroll-animate grid lg:grid-cols-2 gap-10 lg:gap-20 items-end">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            광고의 기술이 아니라<br />
            <span className="text-primary-600">매출의 시각으로</span>
          </h2>
          <p className="text-lg text-gray-600 leading-loose">
            우리는 고객사를 광고주가 아닌 함께 성장하는 파트너로 바라봅니다. 불필요한 비용을 덜어내고
            핵심에 집중하는 마케팅을 만들고, 1:1 전담 매니저가 끝까지 책임지고 관리합니다.
            그것이 모바일시스템이 일하는 방식입니다.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-5">
          <div className="scroll-animate relative min-h-[320px] rounded-3xl overflow-hidden">
            <img src="/images/hero.jpg" alt="마케팅 성과 대시보드" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-950 via-primary-950/40 to-primary-500/20" />
            <p className="absolute left-7 bottom-7 text-white text-2xl md:text-3xl font-extrabold leading-snug">
              데이터를 읽고,<br />전략을 세우고, 직접 운영합니다
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {whyUsReasons.map((reason) => (
              <div key={reason.title} className="scroll-animate rounded-3xl bg-white shadow-soft border border-gray-200 p-7">
                <span className="inline-flex w-12 h-12 rounded-2xl bg-primary-100 text-primary-600 items-center justify-center mb-5">
                  <Icon name={reason.icon} className="w-6 h-6" />
                </span>
                <p className="text-lg font-extrabold mb-2">{reason.title}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES RAIL */}
      <section id="services" className="py-24 md:py-32 bg-primary-50">
        <div className="container-custom flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <Eyebrow>SOLUTION</Eyebrow>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">전문 서비스</h2>
            <p className="mt-4 text-gray-600">채널별 전문가가 귀사의 매출 성장을 책임집니다.</p>
          </div>
          <a href="#inquiry-form" className="c-pill border border-gray-300 bg-white hover:bg-gray-100 text-sm">어떤 서비스가 맞을지 상담받기</a>
        </div>
        <div className="c-rail flex gap-5 overflow-x-auto snap-x px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] pb-6">
          {services.map((service) => (
            <Link
              key={service.id}
              to={service.path}
              className="group snap-start shrink-0 w-72 md:w-80 flex flex-col rounded-3xl overflow-hidden bg-white shadow-soft border border-gray-200 hover:border-primary-400 hover:shadow-strong transition-colors duration-300"
            >
              <span className="relative block h-44 overflow-hidden">
                <img
                  src={service.features[0].image}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute left-5 top-5 text-xs font-bold tracking-widest text-white bg-[#070b14]/70 backdrop-blur rounded-full px-3 py-1">
                  {serviceEn[service.id]}
                </span>
                <span className={`absolute left-5 bottom-4 w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}>
                  <Icon name={service.icon} className="w-6 h-6 text-white" />
                </span>
              </span>
              <span className="block p-7 pt-6">
                <strong className="block text-2xl font-extrabold mb-3">{service.title}</strong>
                <span className="block text-sm text-gray-600 leading-relaxed">{service.shortDesc}</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gray-600 group-hover:text-primary-600">
                  자세히 보기
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CHANNELS */}
      <section className="py-24 md:py-32">
        <div className="container-custom text-center mb-12 scroll-animate">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            매출이 일어나는 모든 채널을<br />
            <span className="text-primary-600">모바일시스템</span>이 운영합니다
          </h2>
        </div>
        {[0, 1].map((row) => (
          <div key={row} className="marquee-container mb-4">
            <div className="marquee-content" style={row ? { animationDirection: 'reverse' } : undefined}>
              {[...channels, ...channels, ...channels].map((name, i) => (
                <span key={i} className="mx-2 px-6 py-3 rounded-full border border-gray-200 bg-white text-gray-600 font-semibold">
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* NUMBERS + PROCESS */}
      <section className="py-24 md:py-32 bg-primary-50">
        <div className="container-custom">
          <h2 className="scroll-animate text-3xl md:text-5xl font-extrabold tracking-tight mb-12">숫자로 증명해왔습니다</h2>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
            {stats.map((stat) => (
              <div key={stat.label} className="scroll-animate rounded-3xl bg-white shadow-soft border border-gray-200 p-7">
                <dd className="font-heading font-extrabold text-4xl md:text-5xl">{stat.number}</dd>
                <dt className="mt-3 text-sm font-semibold text-primary-600">{stat.label}</dt>
              </div>
            ))}
          </dl>

          <h3 className="scroll-animate text-2xl md:text-3xl font-extrabold mb-8">운영 프로세스</h3>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {processSteps.map((step) => (
              <li key={step.step} className="scroll-animate rounded-3xl border border-gray-200 p-7">
                <span className="inline-flex w-12 h-12 rounded-2xl bg-primary-100 text-primary-600 items-center justify-center mb-5">
                  <Icon name={step.icon} className="w-6 h-6" />
                </span>
                <span className="block text-lg font-extrabold">
                  <span className="text-primary-600">{String(step.step).padStart(2, '0')}.</span> {step.title}
                </span>
                <p className="mt-3 text-gray-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-custom py-24 md:py-32">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-10 text-center">자주 묻는 질문</h2>
          {faqs.map((faq) => (
            <details key={faq.tag} className="group border-b border-gray-200 py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-lg">
                <span><span className="text-primary-600 text-sm mr-3">{faq.tag}</span>{faq.q}</span>
                <span className="text-2xl text-gray-400 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="inquiry-form" className="pb-28 md:pb-40">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-700 to-primary-900 text-white p-7 md:p-14 grid lg:grid-cols-2 gap-10 items-center">
            <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-accent-500/30 blur-[120px]" />
            <div className="relative">
              <p className="text-sm font-bold tracking-[0.2em] text-accent-400 mb-4">CONTACT</p>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">무료 상담으로<br />시작하세요</h2>
              <p className="mt-5 text-white/70 leading-relaxed">
                10년 경력의 마케팅 전문가가 귀사의 상황을 분석하고 맞춤형 마케팅 전략을 제안해 드립니다.
              </p>
              <a href={`tel:${PHONE}`} className="block mt-8 font-heading font-extrabold text-4xl md:text-5xl">{PHONE}</a>
              <a href={`mailto:${EMAIL}`} className="block mt-1 text-white/60 hover:text-white">{EMAIL}</a>
            </div>
            <div className="c-form relative bg-white text-gray-900 rounded-3xl p-7 md:p-9">
              <h3 className="text-xl font-bold mb-5">문의하기</h3>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      <FloatingCTA />
    </div>
  )
}

export default HomeC
