// ponytail: 시안 A/B/C 비교용 임시 장치. 안이 정해지면 이 파일, SianSwitch,
// 탈락한 pages/Home*.jsx, index.css 의 [data-theme] 블록을 지운다.
const q = new URLSearchParams(window.location.search).get('v')
if (['a', 'b', 'c'].includes(q)) localStorage.setItem('sian', q)
const saved = localStorage.getItem('sian')
export const theme = ['b', 'c'].includes(saved) ? saved : 'a'
document.documentElement.dataset.theme = theme
