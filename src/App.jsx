import { useState } from "react";
import {
  LayoutDashboard, Users, ClipboardList, MessageSquare,
  ChevronRight, AlertTriangle, CheckCircle2, Clock,
  TrendingDown, Search, X, Plus,
  PhoneCall, Video, MessageCircle,
  Briefcase, LogOut, Settings, ChevronDown,
  FileText, Trash2, GripVertical, Send, Eye, Copy,
  ToggleLeft, AlignLeft, List, Star, Calendar, Link2
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────
const STUDENTS = [
  { id: 1,  name: "김도현", track: "풀스택 웹개발",  week: 8, phone: "010-1234-5678", risk: "red",    avg: 1.7, lastCheckin: "2026-04-14", attended: 72 },
  { id: 2,  name: "이수진", track: "풀스택 웹개발",  week: 8, phone: "010-2345-6789", risk: "yellow", avg: 2.8, lastCheckin: "2026-04-14", attended: 88 },
  { id: 3,  name: "박민준", track: "AI·데이터분석",  week: 6, phone: "010-3456-7890", risk: "green",  avg: 4.2, lastCheckin: "2026-04-14", attended: 95 },
  { id: 4,  name: "최지원", track: "풀스택 웹개발",  week: 8, phone: "010-4567-8901", risk: "gray",   avg: null,lastCheckin: "2026-04-07", attended: 60 },
  { id: 5,  name: "정하은", track: "AI·데이터분석",  week: 6, phone: "010-5678-9012", risk: "yellow", avg: 3.0, lastCheckin: "2026-04-14", attended: 82 },
  { id: 6,  name: "강준서", track: "풀스택 웹개발",  week: 8, phone: "010-6789-0123", risk: "green",  avg: 4.5, lastCheckin: "2026-04-14", attended: 97 },
  { id: 7,  name: "윤서연", track: "AI·데이터분석",  week: 6, phone: "010-7890-1234", risk: "red",    avg: 1.3, lastCheckin: "2026-04-14", attended: 55 },
  { id: 8,  name: "임재혁", track: "풀스택 웹개발",  week: 8, phone: "010-8901-2345", risk: "green",  avg: 4.8, lastCheckin: "2026-04-14", attended: 100 },
  { id: 9,  name: "한소희", track: "AI·데이터분석",  week: 6, phone: "010-9012-3456", risk: "yellow", avg: 2.5, lastCheckin: "2026-04-14", attended: 78 },
  { id: 10, name: "오태양", track: "풀스택 웹개발",  week: 8, phone: "010-0123-4567", risk: "green",  avg: 3.9, lastCheckin: "2026-04-14", attended: 91 },
  { id: 11, name: "신예린", track: "AI·데이터분석",  week: 6, phone: "010-1357-2468", risk: "gray",   avg: null,lastCheckin: "2026-04-07", attended: 65 },
  { id: 12, name: "배성우", track: "풀스택 웹개발",  week: 8, phone: "010-2468-3579", risk: "green",  avg: 4.1, lastCheckin: "2026-04-14", attended: 93 },
];

const RESPONSES = [
  { id: 1,  studentId: 1,  studentName: "김도현", track: "풀스택 웹개발", submittedAt: "2026-04-14 09:12", week: 8, q1: 1, q2: 2, q3: 2, pain: "강의 속도가 너무 빨라서 따라가기 힘듭니다. 복습할 시간이 부족해요.", suggestion: "복습 시간을 별도로 주셨으면 좋겠어요.", risk: "red" },
  { id: 2,  studentId: 7,  studentName: "윤서연", track: "AI·데이터분석", submittedAt: "2026-04-14 10:05", week: 6, q1: 1, q2: 1, q3: 2, pain: "수업 내용이 너무 어렵고 아무것도 모르겠습니다. 포기하고 싶은 생각도 들어요.", suggestion: "기초 보충 수업이 필요합니다.", risk: "red" },
  { id: 3,  studentId: 2,  studentName: "이수진", track: "풀스택 웹개발", submittedAt: "2026-04-14 09:35", week: 8, q1: 3, q2: 2, q3: 3, pain: "팀 프로젝트에서 역할 분담이 불명확해서 스트레스를 받고 있어요.", suggestion: "팀 활동 가이드라인이 있으면 좋겠습니다.", risk: "yellow" },
  { id: 4,  studentId: 5,  studentName: "정하은", track: "AI·데이터분석", submittedAt: "2026-04-14 11:20", week: 6, q1: 3, q2: 3, q3: 3, pain: "취업 준비와 수업을 병행하기가 버겁습니다.", suggestion: "취업 관련 지원이 더 있으면 좋겠어요.", risk: "yellow" },
  { id: 5,  studentId: 9,  studentName: "한소희", track: "AI·데이터분석", submittedAt: "2026-04-14 13:45", week: 6, q1: 2, q2: 3, q3: 3, pain: "강의실 환경(온도, 소음)이 집중하기 어렵습니다.", suggestion: "환경 개선이 필요합니다.", risk: "yellow" },
  { id: 6,  studentId: 3,  studentName: "박민준", track: "AI·데이터분석", submittedAt: "2026-04-14 09:00", week: 6, q1: 4, q2: 4, q3: 5, pain: "", suggestion: "포트폴리오 피드백 기회가 더 있으면 좋겠어요.", risk: "green" },
  { id: 7,  studentId: 6,  studentName: "강준서", track: "풀스택 웹개발", submittedAt: "2026-04-14 09:15", week: 8, q1: 5, q2: 4, q3: 5, pain: "", suggestion: "없습니다. 매우 만족합니다.", risk: "green" },
  { id: 8,  studentId: 8,  studentName: "임재혁", track: "풀스택 웹개발", submittedAt: "2026-04-14 08:55", week: 8, q1: 5, q2: 5, q3: 5, pain: "", suggestion: "추가 심화 과제가 있으면 좋겠습니다.", risk: "green" },
  { id: 9,  studentId: 10, studentName: "오태양", track: "풀스택 웹개발", submittedAt: "2026-04-14 10:30", week: 8, q1: 4, q2: 4, q3: 4, pain: "실습 환경 세팅이 복잡했습니다.", suggestion: "환경 세팅 가이드 문서를 보완해주시면 좋겠어요.", risk: "green" },
  { id: 10, studentId: 12, studentName: "배성우", track: "풀스택 웹개발", submittedAt: "2026-04-14 09:50", week: 8, q1: 4, q2: 4, q3: 4, pain: "", suggestion: "현재 괜찮습니다.", risk: "green" },
];

const INIT_TASKS = [
  { id: 1, studentId: 1, studentName: "김도현", risk: "red",    issue: "강의 속도·복습 시간 부족 호소. 이탈 위험 높음.", method: "대면면담", status: "pending",    assignee: "박운영", dueDate: "2026-04-16", memo: "" },
  { id: 2, studentId: 7, studentName: "윤서연", risk: "red",    issue: "수업 이해 불가, 포기 의향 발언.",               method: "대면면담", status: "inprogress", assignee: "박운영", dueDate: "2026-04-15", memo: "오늘 오후 2시 면담 일정 잡음. 멘토 연결 논의 예정." },
  { id: 3, studentId: 2, studentName: "이수진", risk: "yellow", issue: "팀 프로젝트 역할 분담 갈등.",                   method: "채팅",     status: "pending",    assignee: "김담당", dueDate: "2026-04-17", memo: "" },
  { id: 4, studentId: 5, studentName: "정하은", risk: "yellow", issue: "취업 준비 병행 부담.",                         method: "화상면담", status: "pending",    assignee: "김담당", dueDate: "2026-04-18", memo: "" },
  { id: 5, studentId: 9, studentName: "한소희", risk: "yellow", issue: "강의실 환경(온도/소음) 불만.",                  method: "채팅",     status: "done",       assignee: "박운영", dueDate: "2026-04-15", memo: "에어컨 온도 조정 및 소음 차단 파티션 요청 완료." },
];

const INIT_JOB_REQUESTS = [
  { id: 1, studentId: 3,  studentName: "박민준", track: "AI·데이터분석", types: ["포트폴리오 리뷰"],                     requestedAt: "2026-04-13", status: "pending" },
  { id: 2, studentId: 5,  studentName: "정하은", track: "AI·데이터분석", types: ["이력서·자소서 피드백", "채용 공고 추천"], requestedAt: "2026-04-12", status: "inprogress" },
  { id: 3, studentId: 2,  studentName: "이수진", track: "풀스택 웹개발", types: ["모의 면접"],                          requestedAt: "2026-04-10", status: "done" },
];

const CHECKIN_HISTORY = {
  1: [{ week: "5주차", q1:3,q2:3,q3:4 },{ week:"6주차",q1:2,q2:3,q3:3 },{ week:"7주차",q1:2,q2:2,q3:2 },{ week:"8주차",q1:1,q2:2,q3:2 }],
  7: [{ week: "3주차", q1:3,q2:3,q3:3 },{ week:"4주차",q1:2,q2:2,q3:3 },{ week:"5주차",q1:2,q2:2,q3:2 },{ week:"6주차",q1:1,q2:1,q3:2 }],
  2: [{ week: "5주차", q1:4,q2:3,q3:4 },{ week:"6주차",q1:3,q2:3,q3:4 },{ week:"7주차",q1:3,q2:3,q3:3 },{ week:"8주차",q1:3,q2:2,q3:3 }],
};

// ── Constants ────────────────────────────────────────────────────────────────
const RISK = {
  red:    { label:"위험",   dot:"bg-red-500",    badge:"bg-red-50 text-red-600 border border-red-200",       bg:"bg-red-50",    text:"text-red-600",    border:"border-red-200" },
  yellow: { label:"주의",   dot:"bg-yellow-400", badge:"bg-yellow-50 text-yellow-700 border border-yellow-200", bg:"bg-yellow-50", text:"text-yellow-700", border:"border-yellow-200" },
  green:  { label:"양호",   dot:"bg-green-500",  badge:"bg-green-50 text-green-700 border border-green-200",   bg:"bg-green-50",  text:"text-green-700",  border:"border-green-200" },
  gray:   { label:"미응답", dot:"bg-gray-400",   badge:"bg-gray-100 text-gray-500 border border-gray-200",    bg:"bg-gray-100",  text:"text-gray-500",   border:"border-gray-200" },
};

const STATUS = {
  pending:    { label:"미처리", cls:"bg-red-50 text-red-600 border border-red-200" },
  inprogress: { label:"진행중", cls:"bg-blue-50 text-blue-600 border border-blue-200" },
  done:       { label:"완료",   cls:"bg-green-50 text-green-700 border border-green-200" },
};

const METHOD_ICON = {
  "대면면담": <PhoneCall size={13} />,
  "화상면담": <Video size={13} />,
  "채팅":     <MessageCircle size={13} />,
};

// ── Small UI components ───────────────────────────────────────────────────────
function RiskBadge({ risk }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${RISK[risk].badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${RISK[risk].dot}`} />
      {RISK[risk].label}
    </span>
  );
}

function ScoreBar({ value }) {
  if (!value) return <span className="text-gray-300 text-sm">—</span>;
  const color = value >= 4 ? "bg-green-400" : value >= 3 ? "bg-yellow-400" : "bg-red-400";
  const textColor = value >= 4 ? "text-green-600" : value >= 3 ? "text-yellow-600" : "text-red-500";
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-14 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${(value/5)*100}%` }} />
      </div>
      <span className={`text-xs font-semibold ${textColor}`}>{value}</span>
    </div>
  );
}

function SparkLine({ data }) {
  if (!data || data.length < 2) return <span className="text-gray-300 text-xs">—</span>;
  const vals = data.map(d => (d.q1 + d.q2 + d.q3) / 3);
  const W = 80, H = 28;
  const pts = vals.map((v, i) => `${(i/(vals.length-1))*W},${H - ((v-1)/4)*H}`).join(" ");
  const last = vals[vals.length - 1];
  const color = last >= 4 ? "#22c55e" : last >= 3 ? "#eab308" : "#ef4444";
  return (
    <svg width={W} height={H}><polyline fill="none" stroke={color} strokeWidth="2" points={pts} />
      {vals.map((v,i) => <circle key={i} cx={(i/(vals.length-1))*W} cy={H-((v-1)/4)*H} r="2.5" fill={color} />)}
    </svg>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", label: "대시보드",   icon: LayoutDashboard },
  { id: "survey",    label: "설문 관리",  icon: FileText },
  { id: "responses", label: "설문 답변",  icon: MessageSquare },
  { id: "students",  label: "수강생 관리", icon: Users },
  { id: "tasks",     label: "케어 태스크", icon: ClipboardList },
  { id: "jobs",      label: "취업 지원",   icon: Briefcase },
];

function Sidebar({ active, setActive, pendingCount }) {
  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col min-h-screen fixed top-0 left-0 z-10 shadow-sm">
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">CL</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 leading-tight">케어루프</p>
            <p className="text-xs text-gray-400">운영진 대시보드</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActive(id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors ${
              active === id ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}>
            <Icon size={16} />
            <span className="flex-1 text-left">{label}</span>
            {id === "tasks" && pendingCount > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center leading-none">
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="px-2 py-3 border-t border-gray-100 space-y-0.5">
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50">
          <Settings size={15} /> 설정
        </button>
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50">
          <LogOut size={15} /> 로그아웃
        </button>
      </div>
    </aside>
  );
}

// ── Survey Manager ────────────────────────────────────────────────────────────
const INIT_SURVEYS = [
  {
    id: 1, title: "8주차 주간 체크인", week: "8주차", track: "전체",
    status: "sent", sentAt: "2026-04-14 09:00",
    responseCount: 10, totalCount: 12,
    googleFormUrl: "https://forms.gle/example1",
    questions: [
      { id: 1, type: "scale", label: "전반적인 만족도는 어느 정도인가요?",   required: true },
      { id: 2, type: "scale", label: "이번 주 강의 이해도는 어느 정도인가요?", required: true },
      { id: 3, type: "scale", label: "운영(일정·공지·소통)에 만족하시나요?",  required: true },
      { id: 4, type: "text",  label: "지금 가장 힘든 점이 있다면 적어주세요.", required: false },
      { id: 5, type: "text",  label: "운영진에게 건의하고 싶은 사항이 있나요?", required: false },
    ],
  },
  {
    id: 2, title: "7주차 주간 체크인", week: "7주차", track: "전체",
    status: "closed", sentAt: "2026-04-07 09:00",
    responseCount: 11, totalCount: 12,
    googleFormUrl: "",
    questions: [],
  },
  {
    id: 3, title: "중간 만족도 심층 조사", week: "6주차", track: "AI·데이터분석",
    status: "closed", sentAt: "2026-03-31 09:00",
    responseCount: 5, totalCount: 5,
    googleFormUrl: "",
    questions: [],
  },
];

const Q_TYPES = [
  { key: "scale",    label: "점수형 (1~5점)", icon: Star },
  { key: "text",     label: "주관식 (장문)",  icon: AlignLeft },
  { key: "choice",   label: "객관식",         icon: List },
  { key: "yesno",    label: "예/아니오",       icon: ToggleLeft },
];

const SURVEY_STATUS = {
  draft:  { label: "임시저장", cls: "bg-gray-100 text-gray-500 border border-gray-200" },
  sent:   { label: "발송됨",   cls: "bg-blue-50 text-blue-600 border border-blue-200" },
  closed: { label: "마감",     cls: "bg-gray-100 text-gray-400 border border-gray-200" },
};

function SurveyManager() {
  const [subView, setSubView] = useState("list"); // list | create | detail
  const [surveys, setSurveys] = useState(INIT_SURVEYS);
  const [selected, setSelected] = useState(null);

  if (subView === "create") return <SurveyCreate onBack={() => setSubView("list")} onSave={(s) => { setSurveys(sv => [s, ...sv]); setSubView("list"); }} />;
  if (subView === "detail" && selected) return <SurveyDetail survey={selected} onBack={() => setSubView("list")} />;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">설문 관리</h1>
          <p className="text-sm text-gray-400 mt-0.5">체크인 설문 생성 · 발송 · 결과 관리</p>
        </div>
        <button onClick={() => setSubView("create")}
          className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
          <Plus size={14} /> 새 설문 만들기
        </button>
      </div>

      {/* 요약 카드 */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "전체 설문", val: surveys.length, bg: "bg-indigo-50", tc: "text-indigo-600" },
          { label: "발송됨",   val: surveys.filter(s=>s.status==="sent").length,   bg: "bg-blue-50",  tc: "text-blue-600" },
          { label: "마감됨",   val: surveys.filter(s=>s.status==="closed").length, bg: "bg-gray-50",  tc: "text-gray-500" },
        ].map(({ label, val, bg, tc }) => (
          <div key={label} className={`${bg} rounded-xl p-4`}>
            <p className={`text-2xl font-bold ${tc}`}>{val}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* 설문 목록 */}
      <div className="space-y-3">
        {surveys.map(s => (
          <div key={s.id} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-gray-900">{s.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SURVEY_STATUS[s.status].cls}`}>
                    {SURVEY_STATUS[s.status].label}
                  </span>
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs rounded-full">{s.track}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">발송: {s.sentAt} · 문항 {s.questions.length}개</p>
                {/* 응답률 바 */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-40 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-400 rounded-full"
                      style={{ width: `${Math.round(s.responseCount/s.totalCount*100)}%` }} />
                  </div>
                  <span className="text-xs text-gray-500">
                    {s.responseCount}/{s.totalCount}명 응답 ({Math.round(s.responseCount/s.totalCount*100)}%)
                  </span>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                {s.googleFormUrl && (
                  <a href={s.googleFormUrl} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 text-xs bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                    <Link2 size={12} /> 구글폼
                  </a>
                )}
                <button onClick={() => { setSelected(s); setSubView("detail"); }}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                  <Eye size={12} /> 상세보기
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SurveyCreate({ onBack, onSave }) {
  const [title, setTitle] = useState("");
  const [track, setTrack] = useState("전체");
  const [sendType, setSendType] = useState("immediate");
  const [schedDate, setSchedDate] = useState("");
  const [schedTime, setSchedTime] = useState("09:00");
  const [googleUrl, setGoogleUrl] = useState("");
  const [useGoogleForm, setUseGoogleForm] = useState(false);
  const [preview, setPreview] = useState(false);
  const [questions, setQuestions] = useState([
    { id: 1, type: "scale", label: "전반적인 만족도는 어느 정도인가요?",    required: true },
    { id: 2, type: "scale", label: "이번 주 강의 이해도는 어느 정도인가요?",  required: true },
    { id: 3, type: "scale", label: "운영(일정·공지·소통)에 만족하시나요?",   required: true },
    { id: 4, type: "text",  label: "지금 가장 힘든 점이 있다면 적어주세요.", required: false },
    { id: 5, type: "text",  label: "운영진에게 건의하고 싶은 사항이 있나요?", required: false },
  ]);

  const addQ = (type) => setQuestions(qs => [...qs, { id: Date.now(), type, label: "", required: false }]);
  const removeQ = (id) => setQuestions(qs => qs.filter(q => q.id !== id));
  const updateQ = (id, patch) => setQuestions(qs => qs.map(q => q.id===id ? {...q,...patch} : q));

  const handleSave = (status) => {
    const now = new Date().toISOString().slice(0,16).replace("T"," ");
    onSave({
      id: Date.now(), title: title || "제목 없음", week: "신규",
      track, status, sentAt: now,
      responseCount: 0, totalCount: STUDENTS.length,
      googleFormUrl: useGoogleForm ? googleUrl : "",
      questions,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-sm text-indigo-500 hover:underline">← 설문 목록</button>
        <span className="text-gray-300">/</span>
        <span className="text-sm text-gray-600 font-medium">새 설문 만들기</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">새 설문 만들기</h1>
        <div className="flex gap-2">
          <button onClick={() => setPreview(!preview)}
            className={`flex items-center gap-1.5 px-4 py-2 text-sm rounded-lg border transition-colors ${
              preview ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}>
            <Eye size={14} /> {preview ? "편집 모드" : "미리보기"}
          </button>
          <button onClick={() => handleSave("draft")}
            className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition-colors">
            임시저장
          </button>
          <button onClick={() => handleSave("sent")}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
            <Send size={14} /> 발송하기
          </button>
        </div>
      </div>

      {preview ? (
        /* ── 미리보기 모드 ── */
        <SurveyPreview title={title} questions={questions} track={track} />
      ) : (
        /* ── 편집 모드 ── */
        <div className="grid grid-cols-3 gap-5">
          {/* 왼쪽: 문항 편집 */}
          <div className="col-span-2 space-y-4">
            {/* 기본 정보 */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
              <p className="text-sm font-bold text-gray-800">기본 정보</p>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">설문 제목 <span className="text-red-400">*</span></label>
                <input value={title} onChange={e => setTitle(e.target.value)}
                  placeholder="예) 8주차 주간 체크인"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">발송 대상</label>
                <div className="flex gap-2">
                  {["전체", "풀스택 웹개발", "AI·데이터분석"].map(t => (
                    <button key={t} onClick={() => setTrack(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        track === t ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                      }`}>{t}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* 문항 목록 */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-gray-800">설문 문항 <span className="text-gray-400 font-normal">({questions.length}개)</span></p>
              </div>

              {questions.map((q, idx) => (
                <div key={q.id} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50 group">
                  <div className="flex items-center gap-2 mt-2.5 flex-shrink-0">
                    <GripVertical size={14} className="text-gray-300 cursor-grab" />
                    <span className="text-xs text-gray-400 w-4 text-center">{idx+1}</span>
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    {/* 문항 타입 선택 */}
                    <div className="flex gap-1.5 flex-wrap">
                      {Q_TYPES.map(({ key, label, icon: Icon }) => (
                        <button key={key} onClick={() => updateQ(q.id, { type: key })}
                          className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors ${
                            q.type === key ? "bg-indigo-100 text-indigo-700 font-medium" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
                          }`}>
                          <Icon size={11} /> {label}
                        </button>
                      ))}
                    </div>
                    {/* 문항 텍스트 */}
                    <input value={q.label} onChange={e => updateQ(q.id, { label: e.target.value })}
                      placeholder="문항 내용을 입력하세요"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                    {/* 객관식이면 선택지 입력 안내 */}
                    {q.type === "choice" && (
                      <p className="text-xs text-gray-400 pl-1">※ 선택지는 쉼표로 구분 (예: 매우 좋음, 좋음, 보통, 나쁨)</p>
                    )}
                    {/* 필수 여부 */}
                    <label className="flex items-center gap-1.5 cursor-pointer w-fit">
                      <input type="checkbox" checked={q.required} onChange={e => updateQ(q.id, { required: e.target.checked })}
                        className="rounded text-indigo-600" />
                      <span className="text-xs text-gray-500">필수 응답</span>
                    </label>
                  </div>
                  <button onClick={() => removeQ(q.id)}
                    className="mt-2 p-1 text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}

              {/* 문항 추가 버튼들 */}
              <div className="pt-2">
                <p className="text-xs font-semibold text-gray-400 mb-2">문항 추가</p>
                <div className="flex gap-2 flex-wrap">
                  {Q_TYPES.map(({ key, label, icon: Icon }) => (
                    <button key={key} onClick={() => addQ(key)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white border border-dashed border-gray-300 text-gray-500 rounded-lg hover:border-indigo-300 hover:text-indigo-600 transition-colors">
                      <Plus size={12} /> {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 오른쪽: 발송 설정 */}
          <div className="space-y-4">
            {/* 발송 방식 */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
              <p className="text-sm font-bold text-gray-800">발송 방식</p>
              <div className="space-y-2">
                {[
                  { key:"immediate", label:"즉시 발송",   desc:"저장과 동시에 발송" },
                  { key:"scheduled", label:"예약 발송",   desc:"날짜·시간 지정" },
                  { key:"manual",    label:"수동 발송",   desc:"링크만 생성, 직접 전달" },
                ].map(opt => (
                  <label key={opt.key} className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    sendType === opt.key ? "border-indigo-300 bg-indigo-50" : "border-gray-100 hover:bg-gray-50"
                  }`}>
                    <input type="radio" name="sendType" value={opt.key} checked={sendType===opt.key}
                      onChange={() => setSendType(opt.key)} className="mt-0.5 accent-indigo-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">{opt.label}</p>
                      <p className="text-xs text-gray-400">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              {sendType === "scheduled" && (
                <div className="space-y-2 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">날짜</label>
                    <input type="date" value={schedDate} onChange={e => setSchedDate(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">시간</label>
                    <input type="time" value={schedTime} onChange={e => setSchedTime(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                  </div>
                </div>
              )}
            </div>

            {/* 구글폼 연동 */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-gray-800">구글폼 연동</p>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={useGoogleForm} onChange={e => setUseGoogleForm(e.target.checked)}
                    className="rounded accent-indigo-600" />
                  <span className="text-xs text-gray-500">사용</span>
                </label>
              </div>
              {useGoogleForm ? (
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">구글폼 URL</label>
                  <input value={googleUrl} onChange={e => setGoogleUrl(e.target.value)}
                    placeholder="https://forms.gle/..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                  <p className="text-xs text-gray-400 mt-1.5">수강생에게 이 링크가 발송됩니다.</p>
                </div>
              ) : (
                <p className="text-xs text-gray-400">구글폼 연동 없이 케어루프 내부 설문으로 진행합니다.</p>
              )}
            </div>

            {/* 발송 대상 요약 */}
            <div className="bg-indigo-50 rounded-xl border border-indigo-100 p-4">
              <p className="text-xs font-semibold text-indigo-700 mb-2">발송 대상 요약</p>
              <p className="text-sm font-bold text-indigo-900">
                {track === "전체"
                  ? `전체 ${STUDENTS.length}명`
                  : `${track} ${STUDENTS.filter(s=>s.track===track).length}명`}
              </p>
              <div className="mt-2 space-y-0.5">
                {(track === "전체" ? STUDENTS : STUDENTS.filter(s=>s.track===track)).slice(0,4).map(s => (
                  <p key={s.id} className="text-xs text-indigo-600">{s.name}</p>
                ))}
                {(track === "전체" ? STUDENTS : STUDENTS.filter(s=>s.track===track)).length > 4 && (
                  <p className="text-xs text-indigo-400">외 {(track==="전체"?STUDENTS:STUDENTS.filter(s=>s.track===track)).length-4}명...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SurveyPreview({ title, questions, track }) {
  const [answers, setAnswers] = useState({});
  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-indigo-600 rounded-t-2xl p-6 text-white">
        <p className="text-xs text-indigo-300 mb-1">케어루프 체크인</p>
        <h2 className="text-lg font-bold">{title || "설문 제목"}</h2>
        <p className="text-sm text-indigo-200 mt-1">발송 대상: {track}</p>
      </div>
      <div className="bg-white rounded-b-2xl border border-t-0 border-gray-200 p-6 space-y-6 shadow-sm">
        {questions.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-8">문항을 추가해주세요.</p>
        )}
        {questions.map((q, idx) => (
          <div key={q.id}>
            <p className="text-sm font-medium text-gray-800 mb-2">
              {idx+1}. {q.label || "문항 내용"}
              {q.required && <span className="text-red-400 ml-1">*</span>}
            </p>
            {q.type === "scale" && (
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400">매우 불만족</span>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(n => (
                    <button key={n} onClick={() => setAnswers(a => ({...a,[q.id]:n}))}
                      className={`w-9 h-9 rounded-full text-sm font-medium border-2 transition-all ${
                        answers[q.id]===n ? "bg-indigo-600 text-white border-indigo-600" : "text-gray-500 border-gray-200 hover:border-indigo-300"
                      }`}>{n}</button>
                  ))}
                </div>
                <span className="text-xs text-gray-400">매우 만족</span>
              </div>
            )}
            {q.type === "text" && (
              <textarea rows={3} placeholder="답변을 입력하세요"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none" />
            )}
            {q.type === "yesno" && (
              <div className="flex gap-2">
                {["예","아니오"].map(opt => (
                  <button key={opt} onClick={() => setAnswers(a => ({...a,[q.id]:opt}))}
                    className={`px-5 py-2 rounded-lg text-sm border-2 transition-all ${
                      answers[q.id]===opt ? "bg-indigo-600 text-white border-indigo-600" : "border-gray-200 text-gray-600 hover:border-indigo-300"
                    }`}>{opt}</button>
                ))}
              </div>
            )}
            {q.type === "choice" && (
              <div className="flex gap-2 flex-wrap">
                {["선택지1","선택지2","선택지3"].map(opt => (
                  <button key={opt} onClick={() => setAnswers(a => ({...a,[q.id]:opt}))}
                    className={`px-4 py-2 rounded-lg text-sm border-2 transition-all ${
                      answers[q.id]===opt ? "bg-indigo-600 text-white border-indigo-600" : "border-gray-200 text-gray-600 hover:border-indigo-300"
                    }`}>{opt}</button>
                ))}
              </div>
            )}
          </div>
        ))}
        {questions.length > 0 && (
          <button className="w-full py-3 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors mt-4">
            제출하기
          </button>
        )}
      </div>
    </div>
  );
}

function SurveyDetail({ survey, onBack }) {
  const respPct = Math.round(survey.responseCount / survey.totalCount * 100);
  return (
    <div className="space-y-5">
      <button onClick={onBack} className="text-sm text-indigo-500 hover:underline">← 설문 목록</button>
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900">{survey.title}</h2>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SURVEY_STATUS[survey.status].cls}`}>
                {SURVEY_STATUS[survey.status].label}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-0.5">발송: {survey.sentAt} · 대상: {survey.track}</p>
          </div>
          {survey.googleFormUrl && (
            <a href={survey.googleFormUrl} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-700 text-sm rounded-lg hover:bg-green-100 transition-colors">
              <Link2 size={14} /> 구글폼 열기
            </a>
          )}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width:`${respPct}%` }} />
            </div>
            <span className="text-sm font-semibold text-gray-700">{survey.responseCount}/{survey.totalCount}명 ({respPct}%)</span>
          </div>
        </div>
      </div>

      {survey.questions.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm font-bold text-gray-800 mb-4">문항 목록</p>
          <div className="space-y-3">
            {survey.questions.map((q, idx) => (
              <div key={q.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                <span className="text-xs text-gray-400 w-5 mt-0.5 flex-shrink-0">{idx+1}.</span>
                <div>
                  <p className="text-sm text-gray-800">{q.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {Q_TYPES.find(t=>t.key===q.type)?.label} · {q.required?"필수":"선택"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({ setActive }) {
  const counts = STUDENTS.reduce((a, s) => ({ ...a, [s.risk]: (a[s.risk]||0)+1 }), {});
  const responded = RESPONSES.length;
  const total = STUDENTS.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">대시보드</h1>
        <p className="text-sm text-gray-400 mt-0.5">2026-04-14(월) · 이번 주 체크인 결과</p>
      </div>

      {/* 응답률 배너 */}
      <div className="bg-indigo-600 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-indigo-200 text-xs">이번 주 체크인 응답률</p>
          <p className="text-white text-3xl font-bold mt-0.5">{Math.round(responded/total*100)}<span className="text-lg font-medium">%</span></p>
          <p className="text-indigo-300 text-xs mt-1">{responded}명 응답 · 미응답 {total-responded}명</p>
        </div>
        <div className="text-right">
          <div className="w-36 h-2 bg-indigo-400/50 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all" style={{ width: `${Math.round(responded/total*100)}%` }} />
          </div>
          <p className="text-indigo-300 text-xs mt-1">전체 {total}명</p>
        </div>
      </div>

      {/* 위험도 카드 4개 */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { key:"red",    label:"위험",   icon:AlertTriangle, ic:"text-red-400",    bg:"bg-red-50",    desc:"즉시 케어 필요" },
          { key:"yellow", label:"주의",   icon:TrendingDown,  ic:"text-yellow-400", bg:"bg-yellow-50", desc:"채팅·화상 케어" },
          { key:"green",  label:"양호",   icon:CheckCircle2,  ic:"text-green-400",  bg:"bg-green-50",  desc:"모니터링 유지" },
          { key:"gray",   label:"미응답", icon:Clock,         ic:"text-gray-400",   bg:"bg-gray-50",   desc:"직접 연락 필요" },
        ].map(({ key, label, icon: Icon, ic, bg, desc }) => (
          <button key={key} onClick={() => setActive("students")}
            className={`${bg} rounded-xl p-4 text-left hover:shadow-sm transition-shadow group border border-transparent hover:border-gray-200`}>
            <div className="flex justify-between items-start">
              <Icon size={18} className={ic} />
              <ChevronRight size={13} className="text-gray-300 group-hover:text-gray-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">{counts[key]||0}<span className="text-sm font-normal text-gray-400 ml-0.5">명</span></p>
            <p className="text-xs font-semibold text-gray-600">{label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* 최신 설문 (위험/주의만) */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-gray-800">주의·위험 응답</p>
            <button onClick={() => setActive("responses")} className="text-xs text-indigo-500 hover:underline">전체보기</button>
          </div>
          <div className="space-y-2">
            {RESPONSES.filter(r => r.risk !== "green").map(r => (
              <div key={r.id} className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-gray-50 cursor-default">
                <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${RISK[r.risk].dot}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-gray-800">{r.studentName}</span>
                    <RiskBadge risk={r.risk} />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{r.pain || r.suggestion}</p>
                </div>
                <span className="text-xs text-gray-300 flex-shrink-0">{r.submittedAt.split(" ")[1]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 미처리 케어 태스크 */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-bold text-gray-800">미처리 케어 태스크</p>
            <button onClick={() => setActive("tasks")} className="text-xs text-indigo-500 hover:underline">전체보기</button>
          </div>
          <div className="space-y-2">
            {INIT_TASKS.filter(t => t.status === "pending").map(t => (
              <div key={t.id} className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-gray-50 cursor-default">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${RISK[t.risk].dot}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-gray-800">{t.studentName}</span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">{METHOD_ICON[t.method]}{t.method}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{t.issue}</p>
                </div>
                <span className="text-xs text-gray-300">{t.dueDate.slice(5)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Responses ─────────────────────────────────────────────────────────────────
function Responses() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  const list = RESPONSES.filter(r => {
    if (filter !== "all" && r.risk !== filter) return false;
    if (search && !r.studentName.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900">설문 답변 관리</h1>
        <p className="text-sm text-gray-400 mt-0.5">구글폼 수집 · 2026-04-14(월) 8주차</p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="이름 검색"
            className="pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-white w-36 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        </div>
        {["all","red","yellow","green"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === f
                ? f === "all" ? "bg-gray-800 text-white" : `${RISK[f].bg} ${RISK[f].text} border ${RISK[f].border}`
                : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}>
            {f === "all" ? `전체 ${RESPONSES.length}` : `${RISK[f].label} ${RESPONSES.filter(r=>r.risk===f).length}`}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-left">
              {["수강생","위험도","만족도","이해도","운영","주요 내용","제출",""].map(h => (
                <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map(r => (
              <>
                <tr key={r.id} onClick={() => setExpanded(expanded===r.id ? null : r.id)}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-800">{r.studentName}</p>
                    <p className="text-xs text-gray-400">{r.track}</p>
                  </td>
                  <td className="px-4 py-3"><RiskBadge risk={r.risk} /></td>
                  <td className="px-4 py-3"><ScoreBar value={r.q1} /></td>
                  <td className="px-4 py-3"><ScoreBar value={r.q2} /></td>
                  <td className="px-4 py-3"><ScoreBar value={r.q3} /></td>
                  <td className="px-4 py-3 max-w-xs">
                    <p className="text-xs text-gray-500 truncate">{r.pain || r.suggestion || "—"}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{r.submittedAt.split(" ")[1]}</td>
                  <td className="px-3 py-3">
                    <ChevronDown size={14} className={`text-gray-300 transition-transform ${expanded===r.id?"rotate-180":""}`} />
                  </td>
                </tr>
                {expanded === r.id && (
                  <tr key={`${r.id}-exp`} className="bg-indigo-50 border-b border-indigo-100">
                    <td colSpan={8} className="px-5 py-4">
                      <div className="grid grid-cols-2 gap-5 text-sm">
                        <div>
                          <p className="text-xs font-semibold text-gray-500 mb-1">힘든 점</p>
                          <p className="text-gray-700 leading-relaxed">{r.pain || "없음"}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-500 mb-1">건의사항</p>
                          <p className="text-gray-700 leading-relaxed">{r.suggestion || "없음"}</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Students ──────────────────────────────────────────────────────────────────
function Students({ setView }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const list = STUDENTS.filter(s => {
    if (filter !== "all" && s.risk !== filter) return false;
    if (search && !s.name.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900">수강생 관리</h1>
        <p className="text-sm text-gray-400 mt-0.5">전체 {STUDENTS.length}명</p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="이름 검색"
            className="pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-white w-36 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        </div>
        {["all","red","yellow","green","gray"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === f
                ? f === "all" ? "bg-gray-800 text-white" : `${RISK[f].bg} ${RISK[f].text} border ${RISK[f].border}`
                : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}>
            {f === "all" ? `전체 ${STUDENTS.length}` : `${RISK[f].label} ${STUDENTS.filter(s=>s.risk===f).length}`}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-left">
              {["수강생","트랙","위험도","평균점수","출석률","주차별 추이","마지막 체크인",""].map(h => (
                <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map(s => (
              <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-800">{s.name}</p>
                  <p className="text-xs text-gray-400">{s.phone}</p>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">{s.track}<br/><span className="text-gray-400">{s.week}주차</span></td>
                <td className="px-4 py-3"><RiskBadge risk={s.risk} /></td>
                <td className="px-4 py-3"><ScoreBar value={s.avg} /></td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-semibold ${s.attended>=90?"text-green-600":s.attended>=75?"text-yellow-600":"text-red-500"}`}>
                    {s.attended}%
                  </span>
                </td>
                <td className="px-4 py-3"><SparkLine data={CHECKIN_HISTORY[s.id]} /></td>
                <td className="px-4 py-3 text-xs text-gray-400">{s.lastCheckin}</td>
                <td className="px-4 py-3">
                  <button onClick={() => setView({ name:"student-detail", id:s.id })}
                    className="text-xs text-indigo-500 hover:underline whitespace-nowrap">상세보기</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Student Detail ────────────────────────────────────────────────────────────
function StudentDetail({ id, setView }) {
  const s = STUDENTS.find(st => st.id === id);
  const responses = RESPONSES.filter(r => r.studentId === id);
  const tasks = INIT_TASKS.filter(t => t.studentId === id);
  const history = CHECKIN_HISTORY[id] || [];
  if (!s) return null;

  return (
    <div className="space-y-5">
      <button onClick={() => setView({ name:"students" })} className="text-sm text-indigo-500 hover:underline flex items-center gap-1">
        ← 수강생 목록
      </button>

      {/* 프로필 헤더 */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-xl flex-shrink-0">
              {s.name[0]}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900">{s.name}</h2>
                <RiskBadge risk={s.risk} />
              </div>
              <p className="text-sm text-gray-500 mt-0.5">{s.track} · {s.week}주차 · {s.phone}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {["채팅","화상면담","대면면담"].map(m => (
              <button key={m} className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-600 text-xs rounded-lg hover:bg-indigo-100 transition-colors">
                {METHOD_ICON[m]} {m}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-gray-100 text-center">
          <div>
            <p className="text-xs text-gray-400 mb-1">평균 점수</p>
            <ScoreBar value={s.avg} />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">출석률</p>
            <p className={`text-sm font-bold ${s.attended>=90?"text-green-600":s.attended>=75?"text-yellow-600":"text-red-500"}`}>{s.attended}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">마지막 체크인</p>
            <p className="text-sm font-medium text-gray-700">{s.lastCheckin}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* 주차별 추이 */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm font-bold text-gray-800 mb-4">주차별 만족도 추이</p>
          {history.length > 0 ? (
            <div className="flex items-end gap-2 h-24 mt-2">
              {history.map((h, i) => {
                const avg = (h.q1+h.q2+h.q3)/3;
                const barH = Math.max(6, (avg/5)*80);
                const color = avg>=4?"bg-green-400":avg>=3?"bg-yellow-400":"bg-red-400";
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-500">{avg.toFixed(1)}</span>
                    <div className={`w-full ${color} rounded-t-sm`} style={{ height:`${barH}px` }} />
                    <span className="text-xs text-gray-400">{h.week}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-400 text-center py-10">히스토리 없음</p>
          )}
        </div>

        {/* 최신 응답 */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm font-bold text-gray-800 mb-4">최신 응답</p>
          {responses.length > 0 ? (
            <div className="space-y-3">
              {responses.map(r => (
                <div key={r.id} className={`p-3 rounded-lg ${RISK[r.risk].bg} border ${RISK[r.risk].border}`}>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-600">{r.week}주차</span>
                    <span className="text-xs text-gray-400">{r.submittedAt}</span>
                  </div>
                  <div className="flex gap-4 mb-2">
                    {[["만족도",r.q1],["이해도",r.q2],["운영",r.q3]].map(([l,v]) => (
                      <div key={l} className="text-center">
                        <p className="text-xs text-gray-400">{l}</p>
                        <p className={`text-sm font-bold ${v>=4?"text-green-600":v>=3?"text-yellow-600":"text-red-500"}`}>{v}점</p>
                      </div>
                    ))}
                  </div>
                  {r.pain && <p className="text-xs text-gray-600 bg-white/70 rounded p-2 mt-1"><span className="font-medium">힘든 점:</span> {r.pain}</p>}
                  {r.suggestion && <p className="text-xs text-gray-600 bg-white/70 rounded p-2 mt-1"><span className="font-medium">건의:</span> {r.suggestion}</p>}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 text-center py-10">이번 주 응답 없음</p>
          )}
        </div>
      </div>

      {/* 케어 기록 */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <p className="text-sm font-bold text-gray-800 mb-4">케어 기록</p>
        {tasks.length > 0 ? (
          <div className="space-y-3">
            {tasks.map(t => (
              <div key={t.id} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 mt-0.5 ${STATUS[t.status].cls}`}>
                  {STATUS[t.status].label}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{t.issue}</p>
                  {t.memo && <p className="text-xs text-blue-700 bg-blue-50 rounded p-2 mt-1.5">{t.memo}</p>}
                  <p className="text-xs text-gray-400 mt-1">{t.method} · 담당: {t.assignee} · 기한: {t.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400 text-center py-8">케어 기록 없음</p>
        )}
      </div>
    </div>
  );
}

// ── Tasks ─────────────────────────────────────────────────────────────────────
function Tasks() {
  const [tasks, setTasks] = useState(INIT_TASKS);
  const [tab, setTab] = useState("pending");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [memoVal, setMemoVal] = useState("");

  const updateStatus = (id, st) => setTasks(ts => ts.map(t => t.id===id ? {...t,status:st} : t));
  const saveMemo = (id) => { setTasks(ts => ts.map(t => t.id===id ? {...t,memo:memoVal} : t)); setEditId(null); };

  const tabList = [
    { key:"pending",    label:"미처리" },
    { key:"inprogress", label:"진행중" },
    { key:"done",       label:"완료" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">케어 태스크</h1>
          <p className="text-sm text-gray-400 mt-0.5">수강생 케어 진행 현황</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
          <Plus size={14} /> 태스크 추가
        </button>
      </div>

      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
        {tabList.map(({ key, label }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
              tab === key ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
            }`}>
            {label}
            <span className={`text-xs rounded-full w-4 h-4 flex items-center justify-center leading-none ${key==="pending"?"bg-red-100 text-red-600":"bg-gray-200 text-gray-500"}`}>
              {tasks.filter(t=>t.status===key).length}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {tasks.filter(t => t.status===tab).map(t => (
          <div key={t.id} className={`bg-white rounded-xl border p-5 ${t.risk==="red"?"border-red-100":t.risk==="yellow"?"border-yellow-100":"border-gray-100"}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <span className={`mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${RISK[t.risk].dot}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-900">{t.studentName}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS[t.status].cls}`}>{STATUS[t.status].label}</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-lg">{METHOD_ICON[t.method]}{t.method}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{t.issue}</p>
                  {t.memo && <div className="mt-2 p-2.5 bg-blue-50 rounded-lg text-xs text-blue-700"><span className="font-medium">메모:</span> {t.memo}</div>}
                  <p className="text-xs text-gray-400 mt-1.5">담당: {t.assignee} · 기한: {t.dueDate}</p>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                {t.status === "pending" && (
                  <button onClick={() => updateStatus(t.id,"inprogress")} className="px-3 py-1.5 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">진행 시작</button>
                )}
                {t.status === "inprogress" && (
                  <button onClick={() => updateStatus(t.id,"done")} className="px-3 py-1.5 text-xs bg-green-50 text-green-700 rounded-lg hover:bg-green-100">완료 처리</button>
                )}
                {t.status !== "done" && (
                  <button onClick={() => { setEditId(t.id); setMemoVal(t.memo); }} className="px-3 py-1.5 text-xs bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100">메모</button>
                )}
              </div>
            </div>
            {editId === t.id && (
              <div className="mt-3 flex gap-2">
                <input value={memoVal} onChange={e => setMemoVal(e.target.value)} placeholder="케어 내용, 면담 결과 등..."
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                <button onClick={() => saveMemo(t.id)} className="px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700">저장</button>
                <button onClick={() => setEditId(null)} className="px-3 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg">취소</button>
              </div>
            )}
          </div>
        ))}
        {tasks.filter(t => t.status===tab).length === 0 && (
          <div className="bg-white rounded-xl border border-gray-100 py-16 text-center">
            <CheckCircle2 size={32} className="text-green-300 mx-auto mb-2" />
            <p className="text-sm text-gray-400">해당 항목이 없습니다.</p>
          </div>
        )}
      </div>

      {/* 태스크 추가 모달 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-gray-900">케어 태스크 추가</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">수강생</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white">
                  {STUDENTS.map(s => <option key={s.id}>{s.name} ({s.track})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">이슈 내용</label>
                <textarea rows={2} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none" placeholder="이슈 내용을 입력하세요" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">케어 방식</label>
                  <select className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white">
                    <option>채팅</option><option>화상면담</option><option>대면면담</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">처리 기한</label>
                  <input type="date" className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">취소</button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">추가</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Job Support ───────────────────────────────────────────────────────────────
function JobSupport() {
  const [requests, setRequests] = useState(INIT_JOB_REQUESTS);
  const update = (id, st) => setRequests(rs => rs.map(r => r.id===id ? {...r,status:st} : r));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900">취업 지원 관리</h1>
        <p className="text-sm text-gray-400 mt-0.5">수강생 취업 지원 신청 현황</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { key:"pending",    label:"미처리", bg:"bg-red-50",   tc:"text-red-600" },
          { key:"inprogress", label:"진행중", bg:"bg-blue-50",  tc:"text-blue-600" },
          { key:"done",       label:"완료",   bg:"bg-green-50", tc:"text-green-600" },
        ].map(({ key, label, bg, tc }) => (
          <div key={key} className={`${bg} rounded-xl p-4`}>
            <p className={`text-2xl font-bold ${tc}`}>{requests.filter(r=>r.status===key).length}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-left">
              {["수강생","신청 유형","신청일","상태",""].map(h => (
                <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requests.map(r => (
              <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-800">{r.studentName}</p>
                  <p className="text-xs text-gray-400">{r.track}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {r.types.map(t => <span key={t} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs rounded-full">{t}</span>)}
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-gray-400">{r.requestedAt}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${STATUS[r.status].cls}`}>
                    {STATUS[r.status].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-right space-x-2">
                  {r.status === "pending"    && <button onClick={() => update(r.id,"inprogress")} className="text-xs text-blue-500 hover:underline">진행 시작</button>}
                  {r.status === "inprogress" && <button onClick={() => update(r.id,"done")}       className="text-xs text-green-600 hover:underline">완료</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("dashboard");
  const [view, setView] = useState({ name: "dashboard" });

  const pendingCount = INIT_TASKS.filter(t => t.status === "pending").length;

  const handleSetActive = (id) => { setActive(id); setView({ name: id }); };
  const handleSetView   = (v)  => { setView(v); setActive(v.name === "student-detail" ? "students" : v.name); };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar active={active} setActive={handleSetActive} pendingCount={pendingCount} />
      <main className="ml-56 flex-1 p-8 max-w-5xl">
        {view.name === "dashboard"      && <Dashboard setActive={handleSetActive} />}
        {view.name === "survey"         && <SurveyManager />}
        {view.name === "responses"      && <Responses />}
        {view.name === "students"       && <Students setView={handleSetView} />}
        {view.name === "student-detail" && <StudentDetail id={view.id} setView={handleSetView} />}
        {view.name === "tasks"          && <Tasks />}
        {view.name === "jobs"           && <JobSupport />}
      </main>
    </div>
  );
}
