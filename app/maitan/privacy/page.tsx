import type { ReactNode } from "react";
import SiteHeader from "../../components/SiteHeader";

export const metadata = {
  title: "Maitan 개인정보 처리방침 | Privacy Policy",
  description: "Maitan 앱의 개인정보 처리방침",
};

const email = "maitan.jlpt@gmail.com";
const emailLink = (
  <a href={`mailto:${email}`} className="hover:underline [color:var(--main-dark-color)]">{email}</a>
);

type Item = [title: string, body: ReactNode];

const ko: Item[] = [
  ["1. 수집하는 정보", "앱은 회원가입이나 로그인이 없고, 이름, 이메일, 전화번호, 위치 등 개인을 알아볼 수 있는 정보를 수집하지 않습니다."],
  ["2. 기기에 저장되는 정보", "퀴즈 기록, 복습 일정, 노트, 설정은 기기에 저장되며, iCloud를 켠 경우 사용자 본인의 iCloud에도 저장됩니다. 개발자는 이 정보를 볼 수 없습니다. 앱을 삭제하면 기기에 있는 정보는 함께 삭제됩니다."],
  ["3. 백업", "사용자가 설정에서 백업 파일을 직접 내보내면, 그 파일은 사용자가 고른 위치에 저장됩니다. 개발자 서버로 전송되지 않습니다."],
  ["4. 알림", "학습 알림은 기기 안에서 예약되는 로컬 알림입니다. 알림을 위해 외부 서버로 정보를 보내지 않습니다. 알림은 iOS 설정에서 언제든 끌 수 있습니다."],
  ["5. 제3자 제공과 광고", "앱에는 광고, 분석 도구, 추적 기능이 없으며, 어떤 정보도 제3자에게 제공하지 않습니다."],
  ["6. 문의", <>개인정보 관련 문의: {emailLink}</>],
  ["7. 변경", "이 방침이 바뀌면 이 페이지에 바뀐 내용과 시행일을 적습니다."],
];

const en: Item[] = [
  ["Information we collect", "There is no account or sign-in. The app does not collect your name, email, phone number, location or anything else that identifies you."],
  ["Data on your device", "Quiz history, review schedule, notes and settings are stored on your device, and in your own iCloud if iCloud is turned on. The developer cannot see them. Data on your device is removed when you delete the app."],
  ["Backups", "If you export a backup file from Settings, it is saved where you choose. It is never sent to the developer."],
  ["Notifications", "Study reminders are scheduled locally on your device. No data is sent to a server for them. You can turn them off anytime in iOS Settings."],
  ["Third parties and ads", "The app has no ads, analytics or tracking, and shares no data with third parties."],
  ["Contact", emailLink],
  ["Changes", "If this policy changes, the new version and its effective date will be posted on this page."],
];

function Sections({ items }: { items: Item[] }) {
  return (
    <>
      {items.map(([title, body]) => (
        <section key={title} className="mt-6">
          <h2 className="text-lg font-semibold mb-1 [color:var(--primary)]">{title}</h2>
          <p className="leading-relaxed [color:var(--primary)]">{body}</p>
        </section>
      ))}
    </>
  );
}

export default function MaitanPrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <SiteHeader />
      <main>
        <article lang="ko" className="mb-16 break-keep">
          <h1 className="text-3xl font-bold mb-2">개인정보 처리방침</h1>
          <p className="text-sm mb-6 [color:var(--Gray3)]">시행일: 2026년 12월 28일</p>
          <p className="leading-relaxed [color:var(--primary)]">
            Maitan(이하 &quot;앱&quot;)은 사용자의 개인정보를 수집하지 않습니다.
          </p>
          <Sections items={ko} />
        </article>
        <article lang="en" className="mb-16">
          <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-sm mb-6 [color:var(--Gray3)]">Effective date: December 28, 2026</p>
          <p className="leading-relaxed [color:var(--primary)]">
            Maitan does not collect any personal information.
          </p>
          <Sections items={en} />
        </article>
      </main>
    </div>
  );
}
