import type { OfficerRecruitment } from '@/content/schema';

const L = (ko: string, en: string) => ({ ko, en });

// The organizers' notice for cohort 3's officers (2026-12). From cohort 3 the club takes startup
// teams only; a person on their own joins as an officer. The headcount is not decided yet, so it
// reads "O명" as in the notice. Applications ended on Dec 19. For the next round, write its dates here,
// in Home.recruit.officers and in RecruitButton (messages), then set the status to open.
export const officerRecruitment: OfficerRecruitment = {
  status: 'closed',
  closesAt: '2026-12-19T23:59:59+09:00',
  lead: L(
    '내년 RISE CREW 3기 운영을 함께할 핵심 운영진을 모집합니다. 3기부터는 창업팀 중심으로 운영되어, 개인은 운영진으로만 참여할 수 있습니다.',
    'We are looking for the core officers who will run RISE CREW cohort 3 next year. From cohort 3 the club is run around startup teams, so individuals can take part only as officers.',
  ),
  facts: [
    { label: L('분야', 'Role'), value: L('RISE CREW 운영진', 'RISE CREW officer') },
    { label: L('인원', 'Openings'), value: L('O명', 'To be announced') },
    {
      label: L('자격', 'Who can apply'),
      value: L(
        '성균관대학교 인문사회과학캠퍼스 소속 학생 (휴학생 또는 수료생 우선 선발)',
        'Students of the SKKU Humanities and Social Sciences Campus (students on leave or who have completed their coursework come first)',
      ),
    },
    {
      label: L('절차', 'Selection'),
      value: L(
        '지원서 제출 → 앵커사업단 면접',
        'Application → interview with the Seoul ANCHOR Project Group',
      ),
    },
  ],
  activities: [
    L(
      '행사 및 프로그램 운영 (앵커사업단과 함께)',
      'Running events and programs, with the Seoul ANCHOR Project Group',
    ),
    L('3기 창업팀 모집 및 운영 지원', 'Recruiting and supporting the cohort 3 startup teams'),
    L(
      '창업팀·멘토·동문 네트워킹 기획과 운영',
      'Planning and running networking for teams, mentors and alumni',
    ),
    L('그 밖의 동아리 자치 운영 전반', 'Everything else it takes to run the club'),
  ],
  goodFit: [
    L(
      '액셀러레이터, 벤처캐피털, 스타트업 생태계에 관심이 많은 분',
      'You care about accelerators, venture capital and the startup ecosystem',
    ),
    L('행사 기획·운영 경험이 있거나 관심이 있는 분', 'You have planned or run events, or want to'),
    L(
      '1년 동안 충분한 시간을 들여 책임감 있게 활동할 수 있는 분',
      'You can give it real time, with responsibility, for a year',
    ),
  ],
  schedule: [
    {
      label: L('지원 기간', 'Applications'),
      value: L('12월 9일(수) ~ 12월 19일(토) 23:59', 'Dec 9 (Wed) – Dec 19 (Sat), 23:59'),
    },
    { label: L('서류 발표', 'Shortlist'), value: L('12월 20일(일)', 'Dec 20 (Sun)') },
    { label: L('대면 면접', 'Interviews'), value: L('12월 21일(월)', 'Dec 21 (Mon), in person') },
    { label: L('최종 발표', 'Final results'), value: L('개별 안내', 'Sent to each applicant') },
  ],
  email: 'risecrew4@gmail.com',
  formUrl:
    'https://drive.google.com/drive/folders/1T2Q2gOQQ8XFCxVlaMa0sNVBy-Vl4CvEF?usp=drive_link',
  instagram: 'skku_risecrew',
};
