import { Link } from 'react-router-dom'
import { services, processSteps, whyUsReasons } from '../data/services'
import { stats, serviceEn, PHONE, EMAIL } from '../data/home'
import InquiryForm from '../components/common/InquiryForm'
import { useSEO } from '../hooks/useSEO'
import { useReveal } from '../hooks/useReveal'
import { Icon } from '../components/icons'

// 시안 B: 흰 바탕 + 검정 글자 + 초대형 영문 타이포 + 포인트 사각형 (참고: creatip.co.kr)

const visionWords = ['EXPERT', 'DATA', 'VALUE', 'PARTNER']
const wrap = 'max-w-7xl mx-auto px-5 sm:px-6 lg:px-8'

const Dot = () => <span className="inline-block w-[0.17em] h-[0.17em] bg-accent-500 ml-[0.06em]" />
const Arrow = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="square" strokeWidth={2} d="M7 17L17 7M9 7h8v8" />
  </svg>
)

// 섹션 머리: 작은 영문 라벨 + 큰 한글 제목 + 설명
const Head = ({ label, title, desc }) => (
  <div className="scroll-animate mb-12 md:mb-16">
    <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-primary-600 mb-5">
      <span className="w-2 h-2 bg-accent-500" />
      {label}
    </p>
    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">{title}</h2>
    {desc && <p className="mt-4 text-lg text-gray-700 max-w-2xl">{desc}</p>}
  </div>
)

function HomeB() {
  useSEO({
    title: '(주)모바일시스템 | 스마트스토어, 쿠팡, 플레이스 마케팅 전문',
    description: '김포마케팅회사 모바일시스템 - 스마트스토어, 쿠팡, 플레이스, 블로그, 유튜브, 인스타그램 마케팅 전문 대행사. 10년 경력 전문가가 직접 관리하는 맞춤형 마케팅 솔루션으로 매출 성장을 경험하세요.',
    path: '/',
  })
  const ref = useReveal()

  return (
    <div ref={ref} className="bg-white text-[#0a0a0a] overflow-x-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* 배경: 오른쪽 사진 + 포인트 빛 */}
        <img
          src="/images/hero.jpg"
          alt=""
          className="absolute right-0 top-0 h-full w-full lg:w-[62%] object-cover grayscale opacity-30"
          style={{ maskImage: 'linear-gradient(to right, transparent, #000 55%)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 55%)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-white/85" />
        <div className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full bg-accent-500/20 blur-[150px]" />

        <div className={`relative ${wrap} pt-36 md:pt-44 pb-16 md:pb-20`}>
          <p className="flex items-center gap-3 text-xs md:text-sm font-semibold tracking-[0.35em] text-primary-600 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-accent-500" />
            ONLINE MARKETING AGENCY · (주)모바일시스템
          </p>

          <h1>
            <span aria-hidden="true" className="block font-heading font-bold leading-[0.9] tracking-tight text-[clamp(3rem,12.4vw,10.5rem)] animate-fade-in-up">
              <span className="block">ONLINE</span>
              <span className="block whitespace-nowrap">MARKETING<Dot /></span>
            </span>
            <span className="block mt-10 text-3xl md:text-5xl font-extrabold tracking-tight">
              온라인 마케팅의 <span className="text-primary-600">새로운 기준</span>
            </span>
          </h1>

          <p className="mt-5 text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl">
            스마트스토어, 쿠팡, 플레이스, 검색광고, 리뷰 마케팅까지.<br className="hidden sm:block" />
            <strong className="text-black">10년 경력 전문가</strong>가 직접 운영하는 맞춤형 솔루션
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#inquiry-form" className="flex items-center gap-6 bg-primary-600 hover:bg-primary-700 text-white font-bold px-7 py-4 transition-colors">
              무료 상담 신청하기 <Arrow />
            </a>
            <a href="#services" className="flex items-center gap-6 border border-black/40 hover:bg-black hover:text-white text-black font-bold px-7 py-4 transition-colors">
              서비스 알아보기
            </a>
          </div>

          {/* 지표 */}
          <dl className="mt-16 md:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-black/20 bg-white/80 backdrop-blur-sm">
            {stats.map((stat) => (
              <div key={stat.label} className="border-r border-b border-black/20 px-6 py-6 md:px-8 md:py-8">
                <dd className="font-heading font-bold tracking-tight text-4xl md:text-5xl">{stat.number}</dd>
                <dt className="mt-2 text-sm md:text-base text-gray-700">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24 md:py-36">
        <div className={wrap}>
          <Head
            label="WHY MOBILE SYSTEM"
            title={<>왜 <span className="text-primary-600">모바일시스템</span>일까요?</>}
            desc="모바일시스템만의 차별화된 서비스로 비즈니스 성장을 경험하세요"
          />
          <div className="grid sm:grid-cols-2 border-t border-l border-black/15">
            {whyUsReasons.map((reason, i) => (
              <div key={reason.title} className="scroll-animate group relative border-r border-b border-black/15 p-8 md:p-12 hover:bg-black/[0.03] transition-colors">
                <span className="absolute right-8 top-8 md:right-12 md:top-12 font-heading text-sm text-gray-500">{String(i + 1).padStart(2, '0')}</span>
                <span className="inline-flex w-14 h-14 mb-8 items-center justify-center bg-accent-500 text-white">
                  <Icon name={reason.icon} className="w-7 h-7" />
                </span>
                <p className="font-heading font-bold leading-none tracking-tight text-5xl md:text-6xl mb-5">{visionWords[i]}</p>
                <p className="text-xl font-bold mb-2">{reason.title}</p>
                <p className="text-gray-700 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE */}
      <section id="services" className="py-24 md:py-36 bg-gray-100">
        <div className={wrap}>
          <Head
            label="SERVICE"
            title={<>전문 서비스로 <span className="text-primary-600">비즈니스를 성장</span>시키세요</>}
            desc="10년 경력의 마케팅 전문가가 귀사의 매출 성장을 책임집니다"
          />
          <ul className="border-t border-black/20">
            {services.map((service, i) => (
              <li key={service.id} className="scroll-animate">
                <Link
                  to={service.path}
                  className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[3rem_1fr_auto_auto] items-center gap-5 md:gap-8 border-b border-black/20 py-6 md:py-7 px-2 hover:bg-black/[0.03] transition-colors"
                >
                  <span className="font-heading text-sm text-gray-500">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-heading font-bold tracking-tight text-3xl md:text-5xl group-hover:text-primary-600 transition-colors">
                      {serviceEn[service.id]}
                    </span>
                    <span className="mt-2 flex items-center gap-2 text-lg font-bold">
                      <Icon name={service.icon} className="w-5 h-5 text-primary-600" />
                      {service.title}
                    </span>
                    <span className="block mt-1 text-gray-700">{service.shortDesc}</span>
                  </span>
                  <img
                    src={service.features[0].image}
                    alt=""
                    loading="lazy"
                    className="hidden md:block w-44 h-24 lg:w-56 lg:h-28 object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                  <span className="w-11 h-11 md:w-12 md:h-12 border border-black/30 flex items-center justify-center group-hover:bg-primary-600 group-hover:border-primary-600 group-hover:text-white transition-colors">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 md:py-36">
        <div className={wrap}>
          <Head
            label="PROCESS"
            title={<><span className="text-primary-600">체계적인 프로세스</span>로 성공을 만들어갑니다</>}
            desc="6단계 전문 프로세스로 귀사의 마케팅 성공을 책임집니다"
          />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/15">
            {processSteps.map((step) => (
              <li key={step.step} className="scroll-animate border-r border-b border-black/15 p-8">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-heading font-bold text-3xl text-primary-600">{String(step.step).padStart(2, '0')}</span>
                  <Icon name={step.icon} className="w-9 h-9 text-gray-700" />
                </div>
                <p className="text-2xl font-bold">{step.title}</p>
                <p className="mt-2 text-gray-700 leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTACT */}
      <section id="inquiry-form" className="py-24 md:py-36 bg-gray-100">
        <div className={`${wrap} grid lg:grid-cols-2 gap-14 items-start`}>
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-primary-600 mb-5">
              <span className="w-2 h-2 bg-accent-500" />
              CONTACT
            </p>
            <h2 className="font-heading font-bold leading-[0.9] tracking-tight text-[clamp(3rem,9vw,7rem)]">
              CONTACT<Dot />
            </h2>
            <p className="mt-8 text-2xl md:text-3xl font-extrabold">무료 상담으로 시작하세요</p>
            <p className="mt-3 text-lg text-gray-700 max-w-md leading-relaxed">
              10년 경력의 마케팅 전문가가 귀사의 상황을 분석하고 맞춤형 마케팅 전략을 제안해 드립니다.
            </p>
            <div className="mt-10">
              <span className="block text-sm text-gray-500 mb-1">대표전화</span>
              <a href={`tel:${PHONE}`} className="block font-heading font-bold text-4xl md:text-5xl hover:text-primary-600 transition-colors">{PHONE}</a>
              <a href={`mailto:${EMAIL}`} className="block mt-2 text-gray-700 hover:text-black">{EMAIL}</a>
            </div>
          </div>
          <div className="b-form bg-white text-gray-900 border border-black/10 p-7 md:p-10">
            <h3 className="text-xl font-bold mb-6">문의하기</h3>
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* 고정 CTA */}
      <div className="fixed bottom-6 right-5 md:right-10 z-40 flex gap-2">
        <a href="#inquiry-form" className="flex items-center gap-6 bg-primary-600 hover:bg-primary-700 text-white text-xs md:text-sm font-bold tracking-wide px-4 py-3 md:py-4 shadow-[0_8px_30px_rgba(6,165,232,0.35)] transition-colors">
          CONTACT US <Arrow />
        </a>
        <a href={`tel:${PHONE}`} className="hidden sm:flex items-center gap-3 bg-white border border-black/25 hover:border-black text-black text-sm font-bold px-4 py-4 transition-colors">
          <span className="w-2 h-2 bg-accent-500" /> {PHONE}
        </a>
      </div>
    </div>
  )
}

export default HomeB
