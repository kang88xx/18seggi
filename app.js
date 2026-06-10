const STORAGE_KEY = "relationship-report-mvp:v1";
const USER_KEY = "relationship-report-user:v1";

const seedReports = [
  {
    id: "r-1001",
    status: "approved",
    title: "장기 교제 중 반복된 금전 요구와 잠적 사례",
    category: "연애·관계",
    targetName: "김도윤",
    phone: "010-4821-7635",
    region: "서울 강남",
    summary: "교제 기간 동안 병원비와 사업자금 명목으로 반복 송금을 요구한 뒤 연락이 끊긴 사례입니다.",
    body:
      "제보자는 8개월간 교제하면서 총 7회에 걸쳐 금전 지원을 했고, 상환 약속 대화와 입금 내역을 제출했습니다. 운영자는 제출된 대화 흐름, 송금 내역, 날짜 일치 여부를 확인했습니다.",
    evidenceUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    reportedAt: "2026-06-08",
    approvedAt: "2026-06-10",
    views: 1842,
    reactions: 38,
    comments: [
      { author: "mooncheck", text: "송금 요구 패턴이 비슷한 사례가 더 있는지 확인 필요해 보입니다." },
      { author: "urbanline", text: "상세 증거는 운영자 보관이라는 점이 좋네요." },
    ],
    timeline: ["2025-10 첫 연락", "2026-01 금전 요구 시작", "2026-05 연락 두절", "2026-06 운영자 승인"],
  },
  {
    id: "r-1002",
    status: "approved",
    title: "동시 교제 정황과 거짓 신분 설명 제보",
    category: "바람",
    targetName: "이서준",
    phone: "010-9360-2214",
    region: "부산 해운대",
    summary: "결혼 예정이라고 설명했으나 복수의 교제 정황과 상반된 자기소개가 확인된 사례입니다.",
    body:
      "제보자는 상대가 미혼이라고 말한 대화와 다른 관계자에게 기혼이라고 설명한 대화를 함께 제출했습니다. 운영자는 원본 캡처의 시간 순서와 중복 제보 여부를 검토했습니다.",
    evidenceUrl:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900&q=80",
    reportedAt: "2026-06-05",
    approvedAt: "2026-06-09",
    views: 2317,
    reactions: 71,
    comments: [{ author: "bluepaper", text: "이의제기 절차가 같이 보이면 더 신뢰가 갈 것 같습니다." }],
    timeline: ["2026-02 만남 시작", "2026-04 상반된 신분 설명 확인", "2026-06 제보 접수", "2026-06 운영자 승인"],
  },
  {
    id: "r-1003",
    status: "approved",
    title: "소개팅 앱 투자 권유 후 차단 사례",
    category: "사기 의심",
    targetName: "박민재",
    phone: "010-1188-9072",
    region: "경기 성남",
    summary: "소개팅 앱에서 만난 뒤 가상자산 투자 링크 가입을 유도하고 손실 발생 후 차단한 사례입니다.",
    body:
      "제보자는 앱 대화 내역, 외부 메신저 전환 내역, 투자 사이트 링크, 차단 화면을 제출했습니다. 운영자는 피해 금액 확정이 아닌 투자 유도 정황 중심으로 승인했습니다.",
    evidenceUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    reportedAt: "2026-06-01",
    approvedAt: "2026-06-07",
    views: 1214,
    reactions: 29,
    comments: [],
    timeline: ["2026-03 앱 매칭", "2026-04 외부 링크 유도", "2026-05 차단", "2026-06 운영자 승인"],
  },
  {
    id: "r-1004",
    status: "pending",
    title: "반복 약속 취소와 금전 대여 요청",
    category: "연애·관계",
    targetName: "최하린",
    phone: "010-3320-4451",
    region: "대전 서구",
    summary: "대여금 상환 약속과 만남 약속을 반복적으로 어긴 사례로 심사 대기 중입니다.",
    body: "원본 자료의 날짜와 금액 확인이 필요합니다.",
    evidenceUrl:
      "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=900&q=80",
    reportedAt: "2026-06-10",
    approvedAt: "",
    views: 0,
    reactions: 0,
    comments: [],
    timeline: ["2026-06 제보 접수"],
  },
];

const communityThreads = [
  {
    title: "제보 전 증거 정리는 어떻게 하는 게 좋나요?",
    body: "대화 캡처, 송금 내역, 날짜 순서가 맞아야 심사가 빠르게 진행됩니다.",
    replies: 12,
  },
  {
    title: "이의제기 들어오면 게시글은 어떻게 되나요?",
    body: "운영자가 원본 자료를 재검토하는 동안 노출 범위를 제한하는 방식이 적절합니다.",
    replies: 8,
  },
  {
    title: "멤버십이 생기면 어떤 기능이 유료가 되어야 할까요?",
    body: "검색 알림, 관심 지역 모니터링, 상세 필터 정도가 초기 후보입니다.",
    replies: 15,
  },
  {
    title: "사진 공개 기준에 대한 의견",
    body: "얼굴 사진은 원본 보관, 공개본은 검토 후 노출하는 정책이 필요해 보입니다.",
    replies: 21,
  },
];

const state = loadState();
let currentRoute = location.hash.replace("#", "") || "home";
let activeCategory = "전체";
let searchTerm = "";
let selectedReportId = null;
let currentUser = loadUser();

const view = document.querySelector("#view");
const dashboard = document.querySelector("#dashboard");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const authDialog = document.querySelector("#authDialog");
const loginButton = document.querySelector("#loginButton");
const accountLabel = document.querySelector("#accountLabel");
const authForm = document.querySelector("#authForm");
const emailInput = document.querySelector("#emailInput");
const nicknameInput = document.querySelector("#nicknameInput");

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  const initial = { reports: seedReports };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadUser() {
  const saved = localStorage.getItem(USER_KEY);
  return saved ? JSON.parse(saved) : null;
}

function saveUser(user) {
  currentUser = user;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  renderAccount();
}

function maskName(name) {
  const clean = name.trim();
  if (clean.length <= 1) return clean;
  return clean.slice(0, 2) + "*".repeat(Math.max(1, clean.length - 2));
}

function maskPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  const show = Math.ceil(digits.length / 2);
  const visible = digits.slice(0, show);
  const hidden = "*".repeat(Math.max(0, digits.length - show));
  return `${visible}${hidden}`.replace(/^(\d{3})(\d{4})(.*)$/, "$1-$2-$3");
}

function approvedReports() {
  return state.reports.filter((report) => report.status === "approved");
}

function filteredReports() {
  const term = searchTerm.trim().toLowerCase();
  return approvedReports().filter((report) => {
    const categoryMatch = activeCategory === "전체" || report.category === activeCategory;
    const haystack = [
      report.title,
      report.category,
      report.targetName,
      report.phone,
      report.region,
      report.summary,
      report.body,
    ]
      .join(" ")
      .toLowerCase();
    return categoryMatch && (!term || haystack.includes(term));
  });
}

function setRoute(route) {
  currentRoute = route || "home";
  selectedReportId = currentRoute.startsWith("report/") ? currentRoute.split("/")[1] : null;
  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === currentRoute || (selectedReportId && link.dataset.route === "home"));
  });
  render();
}

function renderAccount() {
  accountLabel.textContent = currentUser ? `${currentUser.nickname}님` : "비회원";
  loginButton.textContent = currentUser ? "계정 전환" : "회원가입/로그인";
}

function renderDashboard() {
  const approved = approvedReports();
  const pending = state.reports.filter((report) => report.status === "pending");
  const comments = approved.reduce((sum, report) => sum + report.comments.length, 0);
  const views = approved.reduce((sum, report) => sum + report.views, 0);
  dashboard.innerHTML = [
    stat("승인 공개", `${approved.length}건`),
    stat("심사 대기", `${pending.length}건`),
    stat("커뮤니티 댓글", `${comments}개`),
    stat("누적 조회", views.toLocaleString("ko-KR")),
  ].join("");
}

function stat(label, value) {
  return `<article class="stat"><span>${label}</span><strong>${value}</strong></article>`;
}

function render() {
  renderDashboard();
  if (selectedReportId) {
    renderDetail(selectedReportId);
    return;
  }

  const routes = {
    home: renderHome,
    submit: renderSubmit,
    community: renderCommunity,
    review: renderReview,
    policy: renderPolicy,
  };
  (routes[currentRoute] || renderHome)();
}

function renderHome() {
  const categories = ["전체", "바람", "연애·관계", "사기 의심"];
  const reports = filteredReports();
  view.innerHTML = `
    <div class="layout">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h1>승인 사례</h1>
            <p>검색과 분류로 검증된 제보만 확인합니다.</p>
          </div>
          <a class="primary" href="#submit">제보하기</a>
        </div>
        <div class="filters">
          ${categories
            .map((category) => `<button class="chip ${category === activeCategory ? "active" : ""}" data-category="${category}" type="button">${category}</button>`)
            .join("")}
        </div>
        <div class="report-list" id="reportList"></div>
      </section>
      <aside class="side-stack">
        <section class="side-box">
          <h2>실시간 관심 사례</h2>
          <ul class="compact-list">
            ${approvedReports()
              .slice()
              .sort((a, b) => b.views - a.views)
              .slice(0, 5)
              .map((report) => `<li><a href="#report/${report.id}">${report.title}</a><span>${report.views.toLocaleString("ko-KR")} 조회</span></li>`)
              .join("")}
          </ul>
        </section>
        <section class="side-box">
          <h2>멤버십 예정</h2>
          <ul class="compact-list">
            <li><strong>관심 키워드 알림</strong><span>출시 전</span></li>
            <li><strong>지역·연락처 고급 필터</strong><span>출시 전</span></li>
            <li><strong>심사 리포트 보관함</strong><span>출시 전</span></li>
          </ul>
        </section>
        <section class="side-box">
          <h2>운영 상태</h2>
          <ul class="compact-list">
            <li><strong>승인 전 공개</strong><span>불가</span></li>
            <li><strong>원본 증거</strong><span>운영자만 열람</span></li>
            <li><strong>이의제기</strong><span>상시 접수</span></li>
          </ul>
        </section>
      </aside>
    </div>
  `;
  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderHome();
    });
  });
  renderReportList(reports);
}

function renderReportList(reports) {
  const list = document.querySelector("#reportList");
  if (!reports.length) {
    list.innerHTML = `<div class="empty">조건에 맞는 승인 사례가 없습니다.</div>`;
    return;
  }
  const template = document.querySelector("#reportCardTemplate");
  reports.forEach((report) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".report-card").dataset.id = report.id;
    node.querySelector(".thumb-wrap").href = `#report/${report.id}`;
    node.querySelector(".thumb").src = report.evidenceUrl;
    node.querySelector(".thumb").alt = `${report.category} 증거 이미지`;
    node.querySelector(".status-pill").textContent = "승인";
    node.querySelector(".category").textContent = report.category;
    node.querySelector(".date").textContent = report.approvedAt;
    node.querySelector(".title").textContent = report.title;
    node.querySelector(".title").href = `#report/${report.id}`;
    node.querySelector(".summary").textContent = report.summary;
    node.querySelector(".name").textContent = maskName(report.targetName);
    node.querySelector(".phone").textContent = maskPhone(report.phone);
    node.querySelector(".region").textContent = report.region;
    node.querySelector(".reaction").textContent = `주의 ${report.reactions}`;
    node.querySelector(".reaction").addEventListener("click", () => react(report.id));
    node.querySelector(".detail").href = `#report/${report.id}`;
    list.appendChild(node);
  });
}

function renderSubmit() {
  view.innerHTML = `
    <section class="panel">
      <div class="panel-head">
        <div>
          <h1>제보하기</h1>
          <p>회원만 제보할 수 있으며 제출 직후에는 운영자만 볼 수 있습니다.</p>
        </div>
        <span class="pill">${currentUser ? "로그인됨" : "회원가입 필요"}</span>
      </div>
      <form class="form-grid" id="reportForm">
        <label>
          제보 유형
          <select name="category" required>
            <option>바람</option>
            <option>연애·관계</option>
            <option>사기 의심</option>
          </select>
        </label>
        <label>
          지역
          <input name="region" required placeholder="서울 강남" />
        </label>
        <label>
          상대 이름
          <input name="targetName" required placeholder="홍길동" />
        </label>
        <label>
          상대 연락처
          <input name="phone" required placeholder="010-1234-5678" />
        </label>
        <label class="wide">
          제목
          <input name="title" required placeholder="사례를 한 줄로 요약" />
        </label>
        <label class="wide">
          요약
          <input name="summary" required placeholder="목록에 노출될 짧은 설명" />
        </label>
        <label class="wide">
          상세 내용
          <textarea name="body" required placeholder="날짜 순서, 대화 흐름, 피해 내용, 확인 가능한 정황을 작성"></textarea>
        </label>
        <label class="wide">
          증거 사진 URL
          <input name="evidenceUrl" required placeholder="https://..." />
        </label>
        <label class="wide">
          제출 동의
          <select name="consent" required>
            <option value="">선택</option>
            <option value="yes">원본 증거를 운영자 심사 목적으로 제출합니다.</option>
          </select>
        </label>
        <div class="form-actions">
          <button class="ghost" type="reset">초기화</button>
          <button class="primary" type="submit">심사 요청</button>
        </div>
      </form>
    </section>
  `;
  document.querySelector("#reportForm").addEventListener("submit", submitReport);
}

function renderDetail(id) {
  const report = state.reports.find((item) => item.id === id && item.status === "approved");
  if (!report) {
    view.innerHTML = `<section class="panel"><div class="empty">공개된 사례가 아니거나 삭제되었습니다.</div></section>`;
    return;
  }
  report.views += 1;
  saveState();
  view.innerHTML = `
    <div class="detail-grid">
      <article class="panel detail-article">
        <div class="meta-row"><span class="category">${report.category}</span><span>${report.approvedAt} 승인</span><span>${report.views.toLocaleString("ko-KR")} 조회</span></div>
        <h1>${report.title}</h1>
        <dl class="identity-grid">
          <div><dt>공개 이름</dt><dd>${maskName(report.targetName)}</dd></div>
          <div><dt>공개 연락처</dt><dd>${maskPhone(report.phone)}</dd></div>
          <div><dt>지역</dt><dd>${report.region}</dd></div>
        </dl>
        <img class="evidence" src="${report.evidenceUrl}" alt="${report.category} 증거 이미지" />
        <p>${report.body}</p>
        <h2>확인 타임라인</h2>
        <ul class="timeline">${report.timeline.map((item) => `<li>${item}</li>`).join("")}</ul>
        <div class="comment-box">
          <h2>댓글</h2>
          <textarea id="commentText" placeholder="회원 댓글 작성"></textarea>
          <div class="form-actions">
            <button class="primary" id="commentButton" type="button">댓글 등록</button>
          </div>
        </div>
        <div class="comments">
          ${report.comments.length ? report.comments.map((comment) => `<div class="comment"><strong>${comment.author}</strong><span>${comment.text}</span></div>`).join("") : `<div class="empty">아직 댓글이 없습니다.</div>`}
        </div>
      </article>
      <aside class="side-stack">
        <section class="side-box">
          <h2>사례 상태</h2>
          <ul class="compact-list">
            <li><strong>심사 결과</strong><span>승인 공개</span></li>
            <li><strong>원본 증거</strong><span>운영자 보관</span></li>
            <li><strong>이의제기</strong><span>접수 가능</span></li>
          </ul>
        </section>
        <section class="side-box">
          <h2>조치</h2>
          <div class="card-actions">
            <button class="small reaction" type="button" id="detailReact">주의 ${report.reactions}</button>
            <button class="small danger" type="button" id="appealButton">이의제기</button>
          </div>
        </section>
      </aside>
    </div>
  `;
  document.querySelector("#commentButton").addEventListener("click", () => addComment(report.id));
  document.querySelector("#detailReact").addEventListener("click", () => react(report.id));
  document.querySelector("#appealButton").addEventListener("click", () => alert("이의제기 접수 흐름은 관리자 검토 큐로 연결됩니다."));
}

function renderCommunity() {
  view.innerHTML = `
    <section class="panel">
      <div class="panel-head">
        <div>
          <h1>커뮤니티</h1>
          <p>제보 준비, 심사 기준, 멤버십 의견을 나누는 공간입니다.</p>
        </div>
        <button class="primary" type="button">글쓰기</button>
      </div>
      <div class="community-grid">
        ${communityThreads
          .map(
            (thread) => `
              <article class="thread">
                <h3>${thread.title}</h3>
                <p>${thread.body}</p>
                <span class="pill">댓글 ${thread.replies}</span>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderReview() {
  const pending = state.reports.filter((report) => report.status === "pending");
  view.innerHTML = `
    <section class="panel">
      <div class="panel-head">
        <div>
          <h1>운영자 심사</h1>
          <p>승인 전 제보는 이 화면에서만 확인됩니다.</p>
        </div>
        <span class="pill">관리자 데모</span>
      </div>
      <div class="review-list">
        ${
          pending.length
            ? pending
                .map(
                  (report) => `
                    <article class="review-item">
                      <div>
                        <div class="meta-row"><span class="category">${report.category}</span><span>${report.reportedAt} 접수</span></div>
                        <h2>${report.title}</h2>
                        <p>${report.summary}</p>
                        <dl class="identity-grid">
                          <div><dt>이름</dt><dd>${maskName(report.targetName)}</dd></div>
                          <div><dt>연락처</dt><dd>${maskPhone(report.phone)}</dd></div>
                          <div><dt>지역</dt><dd>${report.region}</dd></div>
                        </dl>
                      </div>
                      <div class="review-actions">
                        <button class="primary" data-approve="${report.id}" type="button">승인</button>
                        <button class="danger" data-reject="${report.id}" type="button">반려</button>
                      </div>
                    </article>
                  `,
                )
                .join("")
            : `<div class="empty">심사 대기 중인 제보가 없습니다.</div>`
        }
      </div>
    </section>
  `;
  document.querySelectorAll("[data-approve]").forEach((button) => {
    button.addEventListener("click", () => approveReport(button.dataset.approve));
  });
  document.querySelectorAll("[data-reject]").forEach((button) => {
    button.addEventListener("click", () => rejectReport(button.dataset.reject));
  });
}

function renderPolicy() {
  view.innerHTML = `
    <section class="panel">
      <div class="panel-head">
        <div>
          <h1>운영 정책</h1>
          <p>콘텐츠 신뢰와 피해 확산 방지를 위한 최소 기준입니다.</p>
        </div>
      </div>
      <div class="policy-grid">
        <article class="policy-card">
          <h3>제보 기준</h3>
          <p>날짜, 대화 흐름, 송금 내역, 만남 정황처럼 운영자가 확인 가능한 자료가 있어야 심사됩니다.</p>
        </article>
        <article class="policy-card">
          <h3>공개 기준</h3>
          <p>이름은 최대 2글자, 연락처는 약 50%만 공개합니다. 원본 자료는 운영자 검토 목적으로만 보관합니다.</p>
        </article>
        <article class="policy-card">
          <h3>이의제기</h3>
          <p>당사자 또는 이해관계자는 게시중단과 재심사를 요청할 수 있으며, 재검토 중 노출이 제한될 수 있습니다.</p>
        </article>
        <article class="policy-card">
          <h3>멤버십</h3>
          <p>초기에는 무료로 운영하고, 추후 검색 알림과 고급 필터 같은 편의 기능만 유료화 후보로 둡니다.</p>
        </article>
      </div>
    </section>
  `;
}

function submitReport(event) {
  event.preventDefault();
  if (!currentUser) {
    authDialog.showModal();
    return;
  }
  const data = new FormData(event.currentTarget);
  const report = {
    id: `r-${Date.now()}`,
    status: "pending",
    title: data.get("title").trim(),
    category: data.get("category"),
    targetName: data.get("targetName").trim(),
    phone: data.get("phone").trim(),
    region: data.get("region").trim(),
    summary: data.get("summary").trim(),
    body: data.get("body").trim(),
    evidenceUrl: data.get("evidenceUrl").trim(),
    reportedAt: new Date().toISOString().slice(0, 10),
    approvedAt: "",
    views: 0,
    reactions: 0,
    comments: [],
    timeline: ["제보 접수", "운영자 심사 대기"],
  };
  state.reports.unshift(report);
  saveState();
  event.currentTarget.reset();
  location.hash = "#review";
}

function approveReport(id) {
  const report = state.reports.find((item) => item.id === id);
  if (!report) return;
  report.status = "approved";
  report.approvedAt = new Date().toISOString().slice(0, 10);
  report.timeline = [...new Set([...report.timeline, "운영자 승인"])];
  saveState();
  renderReview();
  renderDashboard();
}

function rejectReport(id) {
  const report = state.reports.find((item) => item.id === id);
  if (!report) return;
  report.status = "rejected";
  saveState();
  renderReview();
  renderDashboard();
}

function react(id) {
  const report = state.reports.find((item) => item.id === id);
  if (!report) return;
  report.reactions += 1;
  saveState();
  render();
}

function addComment(id) {
  if (!currentUser) {
    authDialog.showModal();
    return;
  }
  const textarea = document.querySelector("#commentText");
  const text = textarea.value.trim();
  if (!text) return;
  const report = state.reports.find((item) => item.id === id);
  report.comments.unshift({ author: currentUser.nickname, text });
  saveState();
  textarea.value = "";
  renderDetail(id);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchTerm = searchInput.value;
  location.hash = "#home";
  setRoute("home");
});

loginButton.addEventListener("click", () => {
  if (currentUser) {
    emailInput.value = currentUser.email;
    nicknameInput.value = currentUser.nickname;
  }
  authDialog.showModal();
});

authForm.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  saveUser({ email: emailInput.value.trim(), nickname: nicknameInput.value.trim() });
  authDialog.close();
});

window.addEventListener("hashchange", () => setRoute(location.hash.replace("#", "") || "home"));

renderAccount();
setRoute(currentRoute);
