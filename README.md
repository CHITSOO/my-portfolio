# my-portfolio

Claude를 활용해 만든 웹 프로젝트 3개를 한곳에 모은 포트폴리오입니다. 메인 페이지에서 카드를 누르면 해당 프로젝트로 이동합니다.

HTML, CSS, 순수 JavaScript만으로 만들어서 설치하거나 빌드할 것이 없습니다.

**[바로 실행해 보기](https://my-portfolio-ten-beta-10.vercel.app/)**

## 프로젝트

| 프로젝트 | 주요 기능 |
| --- | --- |
| [Todo App](to-do/) | 할 일 추가·완료·삭제, 상태별 필터, 브라우저에 자동 저장 |
| [환율 변환기](fxconverter/) | USD·EUR·KRW·JPY 환율 변환, 통화 서로 바꾸기 |
| [스네이크 게임](snake/) | 난이도 4단계, 50점마다 속도 증가, 최고 점수 기록 |

## 내 컴퓨터에서 실행하기

1. 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/CHITSOO/my-portfolio.git
   ```
2. `my-portfolio` 폴더의 `index.html`을 브라우저로 엽니다.

## 참고

- 환율 변환기는 [ExchangeRate-API](https://www.exchangerate-api.com/)에서 환율을 받아 오므로 인터넷 연결이 필요합니다.
- 스네이크 게임은 방향키로 움직이고 스페이스바로 일시정지합니다. 키보드가 있는 기기에서만 할 수 있습니다.
- 할 일 목록과 최고 점수는 사용 중인 브라우저에만 저장되어 다른 기기에서는 보이지 않습니다.

## 폴더 구성

```text
my-portfolio/
├── index.html      메인 페이지
├── style.css       메인 페이지 디자인
├── main.js         프로젝트 목록과 카드 생성
├── to-do/          Todo App
├── fxconverter/    환율 변환기
└── snake/          스네이크 게임
```

메인 페이지에 카드를 추가하려면 `main.js`의 `projects` 배열에 항목을 하나 더 넣으면 됩니다.
