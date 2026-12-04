import { Link } from 'react-router-dom'
import Logo from './Logo'
import { services } from '../../data/services'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 회사 정보 */}
          <div>
            <Logo className="mb-4" size="small" white />
            <p className="text-sm text-gray-400 mb-4">
              온라인 마케팅 전문 대행사<br />
              모바일시스템과 함께 성장하세요.
            </p>
            <div className="text-sm space-y-1">
              <p>전화: 1566-2137</p>
              <p>이메일: bang5678910@naver.com</p>
            </div>
            <a
              href="tel:1566-2137"
              className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              전화 상담 1566-2137
            </a>
          </div>

          {/* 서비스 링크 */}
          <div>
            <h4 className="text-white font-semibold mb-4">서비스</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.path}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 회사 상세 정보 */}
          <div>
            <h4 className="text-white font-semibold mb-4">회사 정보</h4>
            <ul className="text-sm space-y-2 text-gray-400">
              <li>상호: 주식회사모바일시스템</li>
              <li>대표자: 방서희</li>
              <li>사업자등록번호: 421-87-03393</li>
              <li>주소: 경기도 김포시 고촌읍 장차로13번길 25</li>
            </ul>
          </div>
        </div>

        {/* 저작권 */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} 모바일시스템. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
