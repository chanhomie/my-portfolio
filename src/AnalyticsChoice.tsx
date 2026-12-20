import { useEffect, useState } from "react";
import { enabled, listen, preference, setPreference } from "./analytics";

export default function AnalyticsChoice() {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!enabled()) return;
    const current = preference();
    setActive(true);
    setOpen(current === null);
    if (current) setPreference(current, false);
    return listen();
  }, []);

  if (!active) return null;
  const choose = (answer: "yes" | "no") => {
    setPreference(answer);
    setOpen(false);
  };
  return <>
    <button type="button" className="analytics-settings" aria-expanded={open}
      onClick={() => setOpen(!open)}>방문 통계 설정</button>
    {open && <aside className="analytics-choice" aria-label="방문 통계 설정" data-nosnippet="">
      <div>
        <p>방문 수와 머문 시간, 작품별 반응을 파악하기 위해 Google 애널리틱스 쿠키를 허용할까요?</p>
        <details>
          <summary>수집 항목과 설정 변경</summary>
          <p>허용하면 930스튜디오는 페이지 조회, 유입 경로, 기기 정보, 영상 시청과 문의 버튼 이용 기록을 Google에 전송해 통계를 냅니다. 분석 쿠키의 만료 기간은 90일이며 방문 시 갱신됩니다.</p>
          <p>광고 맞춤설정에는 사용하지 않습니다. 거절해도 사이트를 이용할 수 있고 하단의 ‘방문 통계 설정’에서 언제든 변경할 수 있습니다. 선택은 이 브라우저에 저장됩니다. <a href="https://policies.google.com/technologies/partner-sites?hl=ko" target="_blank" rel="noopener noreferrer">Google 데이터 처리 안내 ↗</a></p>
        </details>
      </div>
      <div className="analytics-actions">
        <button type="button" onClick={() => choose("no")}>거절</button>
        <button type="button" onClick={() => choose("yes")}>허용</button>
      </div>
    </aside>}
  </>;
}
