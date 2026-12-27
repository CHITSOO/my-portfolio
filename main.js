// 프로젝트를 추가하려면 이 배열에 항목을 하나 더 넣으면 됩니다.
// preview는 카드 위쪽에 들어가는 SVG 그림(320x180)입니다.
const projects = [
  {
    title: 'Todo App',
    description: '할 일을 추가하고 완료 여부로 걸러 볼 수 있어요. 목록은 브라우저에 자동 저장됩니다.',
    url: 'to-do/index.html',
    accent: '#8b8df8',
    preview: `
      <g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <rect x="76" y="38" width="22" height="22" rx="6"/>
        <path d="M81 49l5 5 8-10"/>
        <rect x="76" y="79" width="22" height="22" rx="6"/>
        <path d="M81 90l5 5 8-10"/>
        <rect class="muted" x="76" y="120" width="22" height="22" rx="6"/>
      </g>
      <g class="muted-fill">
        <rect x="114" y="45" width="112" height="8" rx="4"/>
        <rect x="114" y="86" width="78" height="8" rx="4"/>
      </g>
      <rect class="bright-fill" x="114" y="127" width="130" height="8" rx="4"/>`,
  },
  {
    title: '환율 변환기',
    description: 'USD, EUR, KRW, JPY 사이의 금액을 온라인 환율 정보로 변환합니다.',
    url: 'fxconverter/index.html',
    accent: '#5fa8ff',
    preview: `
      <g fill="none" stroke-width="3">
        <circle class="muted" cx="96" cy="90" r="36"/>
        <circle stroke="currentColor" cx="224" cy="90" r="36"/>
        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
          d="M146 80h28m-8-8 8 8-8 8M174 102h-28m8-8-8 8 8 8"/>
      </g>
      <g font-size="32" font-weight="600" text-anchor="middle">
        <text class="bright-fill" x="96" y="101">$</text>
        <text fill="currentColor" x="224" y="101">₩</text>
      </g>`,
  },
  {
    title: '스네이크 게임',
    description: '방향키로 뱀을 움직여 먹이를 모으세요. 난이도를 고를 수 있고 최고 점수가 기록됩니다.',
    url: 'snake/index.html',
    accent: '#7bd88f',
    preview: `
      <path d="M80 130h60V90h50V50h20" fill="none" stroke="currentColor"
        stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="211" cy="46" r="2.5" fill="#12151b"/>
      <rect x="244" y="42" width="16" height="16" rx="5" fill="#ff6b6b"/>`,
  },
];

function createCard({ title, description, url, accent, preview }) {
  const item = document.createElement('li');

  // 카드 전체가 링크라서 키보드(Tab, Enter)와 새 탭 열기도 그대로 동작
  const link = document.createElement('a');
  link.className = 'card';
  link.href = url;
  link.style.setProperty('--accent', accent);
  link.innerHTML = `
    <svg class="preview" viewBox="0 0 320 180" aria-hidden="true">${preview}</svg>
    <div class="card-body">
      <h2>${title}</h2>
      <p>${description}</p>
    </div>`;

  item.append(link);
  return item;
}

document.getElementById('projects').append(...projects.map(createCard));
