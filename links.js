// 링크와 일정은 이 파일만 고치면 됩니다.
// - url이 ""(빈칸)이면 버튼 모양만 보이고 눌러도 아무 일도 없습니다.
// - 날짜는 "2026-12-21"처럼 적고, 한국 시간 기준으로 시작일 0시부터 종료일 밤 12시까지 보입니다.
// - 구글 로그인이 필요한 링크에는 login: true를 붙입니다. 인스타·카톡 안에서 열면 바깥 브라우저로 안내합니다.

// true로 바꾸면 링크가 빈 버튼에 "준비 중"이 표시됩니다.
const SHOW_SOON = false;

// 맨 위 큰 칸: 오늘 날짜에 맞는 항목이 위에서부터 하나만 보이고, 없으면 칸이 사라집니다.
const NOW = [
  { start: "2026-12-21", end: "2026-12-26", label: "지금 모집 중", title: "집행위원\n리크루팅",
    text: "12/21(월) – 12/26(토)", button: "지원서 작성하기", url: "https://forms.gle/W1iNqJ4TN7Cv1v1t5", login: true },
  { start: "2026-12-27", end: "2026-12-27", label: "집행위원 리크루팅", title: "면접 대상자\n안내",
    text: "12/27(일)", button: "", url: "" },
  { start: "2026-12-28", end: "2026-12-29", label: "집행위원 리크루팅", title: "면접\n진행 중",
    text: "12/28(월) – 12/29(화)", button: "", url: "" },
  { start: "2026-12-30", end: "2026-12-30", label: "집행위원 리크루팅", title: "최종 합격자\n발표",
    text: "12/30(수)", button: "", url: "" },
];

// 아래 버튼 목록. icon은 mail, talk, doc, rule, mic 중에서 고릅니다.
const SECTIONS = [
  { title: "의견 보내기", links: [
    { icon: "mail", title: "이과대학 신문고", text: "건의와 불편 사항", url: "" },
    { icon: "talk", title: "학생회장 직통 톡방", text: "카카오톡 오픈채팅", url: "" },
    { icon: "talk", title: "부학생회장 직통 톡방", text: "카카오톡 오픈채팅", url: "" },
  ]},
  { title: "학생회 자료", links: [
    { icon: "doc", title: "[E:ON] 정책자료집", text: "공약 전체 보기", url: "" },
    { icon: "rule", title: "학생회 회칙 및 세칙", text: "이과대학 학생회 규정", url: "" },
  ]},
];
