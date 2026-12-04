import { theme } from '../../theme'

// ponytail: 시안 비교용 전환 버튼. 안이 정해지면 삭제.
function SianSwitch() {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex overflow-hidden rounded-md border border-gray-300 shadow-lg">
      <span className="px-3 py-1.5 text-xs font-medium bg-gray-900 text-white">시안</span>
      {['a', 'b', 'c'].map((v) => (
        <a
          key={v}
          href={`/?v=${v}`}
          className={`px-3 py-1.5 text-xs font-bold uppercase ${
            v === theme ? 'bg-primary-700 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          {v}
        </a>
      ))}
    </div>
  )
}

export default SianSwitch
