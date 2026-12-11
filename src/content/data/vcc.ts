import type { VccSession } from '@/content/schema';

const L = (ko: string, en: string) => ({ ko, en });
const CEO = L('대표', 'CEO');

// The VCC sessions, from the card news the organizers made for each (2026). The course ran 14
// times; the first has no card news, so the record starts from the second. Names, companies and
// topics are as the cards have them. `cards` is how many cards the session has: they are
// /images/vcc/<number>-<1..cards>.webp, the cover first.
// TODO(운영진 확인): the English spelling of the companies and of the speakers who are not mentors.
export const vccSessions: VccSession[] = [
  {
    number: 2,
    date: '2026-04-03',
    place: 'skku',
    topic: L(
      '창업가의 현실: 아이디어에서 실행까지',
      'The reality of founding: from idea to execution',
    ),
    speakers: [
      { name: L('김명준', 'Kim Myungjun'), org: L('트립빌더', 'Tripbuilder'), role: CEO },
      { name: L('심덕수', 'Shim Deoksu'), org: L('샘튼', 'Saemteun'), role: CEO },
    ],
    summary: L(
      '대학 재학 중 창업한 경험과 코로나 위기를 도시락 사업으로 넘긴 경험을 들었습니다. 사업을 구조와 지표로 검증하는 법, 전략보다 행동량이 먼저인 이유를 나눴습니다.',
      'One founder started up while at university; the other survived the pandemic by pivoting to lunch boxes. They talked about testing a business with structure and metrics, and why action comes before strategy.',
    ),
    cards: 4,
  },
  {
    number: 3,
    date: '2026-04-10',
    place: 'skku',
    topic: L('숫자를 알아야 비즈니스를 실행할 수 있다', 'Know your numbers to run a business'),
    speakers: [
      {
        name: L('정순진', 'Jung Soonjin'),
        org: L('경영안전진흥원', 'Business Safety Promotion Institute'),
        role: CEO,
        mentor: true,
      },
    ],
    summary: L(
      '스타트업 재무관리와 회계의 기초를 배웠습니다. 부채와 자본, 손익계산서와 재무상태표의 구조를 실제 기업 사례로 살폈습니다.',
      'The basics of startup finance and accounting: debt and equity, the income statement and the balance sheet, through real companies.',
    ),
    cards: 3,
  },
  {
    number: 4,
    date: '2026-05-01',
    place: 'skku',
    topic: L('스타트업을 유지하는 재무 구조', 'The finances that keep a startup alive'),
    speakers: [
      {
        name: L('정순진', 'Jung Soonjin'),
        org: L('경영안전진흥원', 'Business Safety Promotion Institute'),
        role: CEO,
        mentor: true,
      },
    ],
    summary: L(
      '회계 실무와 캐시플로우 관리를 다뤘습니다. 손익분기점(BEP) 분석을 중심으로 투자자 미팅과 경영 판단에 쓰는 숫자를 익혔습니다.',
      'Hands-on accounting and cash-flow management, centred on break-even analysis: the numbers behind investor meetings and everyday decisions.',
    ),
    cards: 3,
  },
  {
    number: 5,
    date: '2026-05-08',
    place: 'skku',
    topic: L('아이디어를 사업으로 만드는 법', 'Turning an idea into a business'),
    speakers: [
      {
        name: L('정경진', 'Jung Gyeongjin'),
        org: L('데이터방앗간', 'Data Bangatgan'),
        role: CEO,
        mentor: true,
      },
    ],
    summary: L(
      '창업은 아이디어가 아니라 돈이 되는 문제를 찾는 데서 시작한다고 배웠습니다. 거절을 두려워하지 않고 고객을 직접 만나는 것이 핵심이었습니다.',
      'A startup begins not with an idea but with a problem people will pay to solve. The key: meet customers yourself, without fearing a no.',
    ),
    cards: 3,
  },
  {
    number: 6,
    date: '2026-05-22',
    place: 'skku',
    topic: L('기술과 시장: 어디에 기회가 있는가', 'Technology and markets: where the openings are'),
    speakers: [{ name: L('지한빈', 'Ji Hanbin'), org: L('하이퍼엑스', 'HyperX'), role: CEO }],
    summary: L(
      '전통 산업의 디지털 전환을 AX·DX 관점에서 살폈습니다. 기회는 레거시 산업과 AI가 만나는 곳에 있고, 작은 팀도 구조를 잘 짜면 빠르게 커질 수 있다고 전했습니다.',
      'How traditional industries are going digital with AI. The opening lies where legacy industry meets AI, and a small team with the right structure can scale fast.',
    ),
    cards: 3,
  },
  {
    number: 7,
    date: '2026-05-29',
    place: 'skku',
    topic: L('돈이 되는 사업모델 설계', 'Designing a business model that earns'),
    speakers: [
      {
        name: L('배준학', 'Bae Junhak'),
        org: L('오라클벤처스', 'Oracle Ventures'),
        role: CEO,
        mentor: true,
      },
    ],
    summary: L(
      '투자자의 눈으로 좋은 사업모델을 따져 봤습니다. 성장하는 시장에 있는지, 경쟁사와 무엇이 다른지를 투자자가 납득하게 보여 주는 법을 배웠습니다.',
      "A good business model through an investor's eyes: showing that the market is growing and that you differ from competitors, in a way investors accept.",
    ),
    cards: 3,
  },
  {
    number: 8,
    date: '2026-06-05',
    place: 'skku',
    topic: L('투자를 끌어오는 스토리 만들기', 'Building a story that draws investment'),
    speakers: [
      {
        name: L('이종휘', 'Lee Jonghwi'),
        org: L('임팩트앤코', 'Impact&Co'),
        role: CEO,
        mentor: true,
      },
    ],
    summary: L(
      '초기 기업이 투자자의 신뢰를 얻는 방법을 배웠습니다. 성장 가능성, 팀의 신뢰도, 고객 중심의 지표가 투자 결정의 기준이라고 짚었습니다.',
      'How an early company earns investor trust. Investors decide on growth potential, a credible team and customer-centred metrics.',
    ),
    cards: 3,
  },
  {
    number: 9,
    date: '2026-09-11',
    place: 'skku',
    topic: L('글로벌 매출 실현하기', 'Making sales abroad'),
    speakers: [
      { name: L('에릭 김', 'Eric Kim'), org: L('원디그리랩스', 'One Degree Labs'), role: CEO },
    ],
    summary: L(
      '해외에서 첫 고객을 얻고 매출로 잇는 법을 여러 기업의 사례로 배웠습니다. 세션에 앞서 지난 VCC의 우수 참여자를 시상했습니다.',
      'Winning first customers abroad and turning them into revenue, through real cases. The session opened with awards for the most engaged participants so far.',
    ),
    cards: 5,
  },
  {
    number: 10,
    date: '2026-09-18',
    place: 'skku',
    topic: L('자금 확보 전략: 정부지원사업 활용법', 'Funding strategy: using government programs'),
    speakers: [
      {
        name: L('김세호', 'Kim Seho'),
        org: L('인터레스트', 'Interest'),
        role: CEO,
        mentor: true,
      },
    ],
    summary: L(
      '나에게 맞는 정부지원사업을 찾고 활용하는 법을 배웠습니다. 지원사업을 따로 보지 않고 투자와 재무까지 묶어 자금 전략을 세우는 관점을 나눴습니다.',
      'Finding and using the government programs that fit. Rather than one program at a time, see them together with investment and finances as one funding strategy.',
    ),
    cards: 5,
  },
  {
    number: 11,
    date: '2026-09-30',
    place: 'skku',
    topic: L('창업 이후의 성장 전략', 'Growing after the launch'),
    speakers: [
      {
        name: L('박철수', 'Park Cheolsu'),
        org: L('아워박스', 'Ourbox'),
        role: CEO,
        mentor: true,
      },
    ],
    summary: L(
      '아워박스가 실제로 성장해 온 과정을 들었습니다. 쉽게 모방할 수 없는 경쟁력을 쌓고, 흑자 전환 시점과 다음 스케일업을 미리 준비하는 법을 배웠습니다.',
      'How Ourbox actually grew: building an edge that is hard to copy, and planning ahead for break-even and the next scale-up.',
    ),
    cards: 5,
  },
  {
    number: 12,
    date: '2026-10-23',
    place: 'skku',
    topic: L('투자자의 시선에서 본 스타트업', "Startups in an investor's eyes"),
    speakers: [
      {
        name: L('김대홍', 'Kim Daehong'),
        org: L('그래비티벤처스', 'Gravity Ventures'),
        role: L('부사장', 'Vice President'),
      },
    ],
    summary: L(
      '성장 단계마다 투자자가 무엇을 보는지 배웠습니다. 초기에는 아이템보다 창업가와 팀의 역량을, 커질수록 사람을 움직이는 리더십을 본다고 전했습니다.',
      'What investors look for at each stage: early on, the founder and team as much as the product; later, leadership that moves people.',
    ),
    cards: 5,
  },
  {
    number: 13,
    date: '2026-11-06',
    place: 'skku',
    topic: L('실리콘밸리 창업가들의 실행 방식', 'How Silicon Valley founders execute'),
    speakers: [{ name: L('신동엽', 'Shin Dongyeop'), org: L('아웃썸', 'Outsome'), role: CEO }],
    summary: L(
      '실리콘밸리의 경쟁력은 실행 속도가 아니라 학습 속도라고 배웠습니다. 제품을 만들기 전에 고객을 만나 가설을 검증하고, 작은 팀으로 매출부터 확인하는 방식을 살폈습니다.',
      "Silicon Valley's edge is the speed of learning, not of execution: meet customers to test the idea before building, and prove sales with a small team.",
    ),
    cards: 5,
  },
  {
    number: 14,
    date: '2026-11-13',
    place: 'kakao',
    topic: L('성공한 스타트업은 무엇이 다른가', 'What successful startups do differently'),
    speakers: [
      { name: L('서대규', 'Seo Daegyu'), org: L('빅모빌리티', 'Big Mobility'), role: CEO },
      { name: L('박상균', 'Park Sanggyun'), org: L('에피카', 'Epika'), role: CEO },
    ],
    summary: L(
      '카카오모빌리티 사옥에서 연 마지막 세션입니다. 두 창업가의 성장 이야기를 듣고 참가팀이 엘리베이터 피칭으로 피드백을 받은 뒤, 수료식으로 마무리했습니다.',
      'The last session, at the Kakao Mobility office. After two founders told their stories, teams gave elevator pitches and got feedback, and the course closed with a graduation.',
    ),
    cards: 5,
  },
];
