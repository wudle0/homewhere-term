import React from "react";

export interface VersionContent {
  date: string;
  content: React.ReactNode;
}

export interface Section {
  id: string;
  title: string;
  versions: VersionContent[];
}

const privacy_2026_04_06: React.ReactNode = (
  <div className="doc-body">
    <h1 className="doc-title">개인정보처리방침</h1>

    <section className="doc-section">
      <h2>총칙</h2>
      <p>
        우리집은어디에(이하 UDY)는 매물 확인·기록·비교를 돕는 서비스이며, 본
        방침은 앱에서 사용하는 선택 권한과 정보 처리 방식에 대해 안내합니다.
      </p>
    </section>

    <section className="doc-section">
      <h2>운영자가 처리하는 정보의 범위</h2>
      <ul>
        <li>
          UDY는 회원가입 기능을 제공하지 않으며, 운영자가 사용자 개인정보를
          서버에 저장하지 않습니다.
        </li>
        <li>
          UDY는 위치, 카메라, 사진, 마이크 권한을 사용자가 선택적으로 허용한
          경우에만 기능 수행에 사용합니다.
        </li>
      </ul>
    </section>

    <section className="doc-section">
      <h2>선택 접근 권한과 이용 목적</h2>
      <table className="doc-table">
        <thead>
          <tr>
            <th>권한</th>
            <th>이용 목적</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>위치 접근</td>
            <td>매물 위치 기록 또는 위치 기반 정리 기능 제공</td>
          </tr>
          <tr>
            <td>카메라</td>
            <td>현장 사진 촬영 기능 제공</td>
          </tr>
          <tr>
            <td>사진/갤러리</td>
            <td>기기에 저장된 사진 첨부 기능 제공</td>
          </tr>
          <tr>
            <td>마이크</td>
            <td>음성 메모 또는 현장 음성 기록 기능 제공</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section className="doc-section">
      <h2>정보의 보유 및 삭제</h2>
      <ul>
        <li>UDY는 별도 서버에 개인정보를 저장하지 않습니다.</li>
        <li>
          사진, 메모, 음성 등 사용자가 생성한 데이터가 기기 내에 저장되는
          경우, 사용자가 앱 내 삭제 기능 또는 앱 삭제를 통해 제거할 수
          있습니다.
        </li>
      </ul>
    </section>

    <section className="doc-section">
      <h2>제3자 제공, 처리위탁</h2>
      <p>
        UDY는 사용자의 개인정보를 제3자에게 제공하지 않으며, 별도의 개인정보
        처리위탁을 하지 않습니다.
      </p>
    </section>

    <section className="doc-section">
      <h2>이용자의 권리와 권한 철회 방법</h2>
      <p>
        사용자는 기기 설정에서 위치, 카메라, 사진, 마이크 권한을 언제든지
        변경하거나 철회할 수 있습니다. 앱에 저장된 기록은 사용자가 직접 삭제할
        수 있으며, 이에 따라 앱 삭제 시 기기 내 데이터가 삭제될 수 있습니다.
      </p>
    </section>

    <section className="doc-section">
      <h2>안전성 확보 조치</h2>
      <p>
        UDY는 앱에서 요청하는 권한을 최소화하고, 운영체제의 권한 통제 체계를
        따르며, 서버에 개인정보를 저장하지 않는 구조로 설계하였습니다.
      </p>
    </section>

    <section className="doc-section">
      <h2>기타 문의처</h2>
      <ul>
        <li>
          이메일 :{" "}
          <a href="mailto:tysnudy@gmail.com">tysnudy@gmail.com</a>
        </li>
        <li>회사명 : 스튜디오 TYS</li>
      </ul>
      <p>
        기타 개인정보 침해에 대한 신고나 상담이 필요한 경우에 아래 기관에 문의
        가능합니다.
      </p>
      <ul>
        <li>
          개인정보침해신고센터 (
          <a href="https://privacy.kisa.or.kr" target="_blank" rel="noreferrer">
            privacy.kisa.or.kr
          </a>{" "}
          / 국번없이 118)
        </li>
        <li>
          대검찰청 사이버수사과 (
          <a href="https://www.spo.go.kr" target="_blank" rel="noreferrer">
            www.spo.go.kr
          </a>{" "}
          / 국번없이 1301)
        </li>
        <li>
          경찰청 사이버안전국 (
          <a
            href="https://cyberbureau.police.go.kr"
            target="_blank"
            rel="noreferrer"
          >
            cyberbureau.police.go.kr
          </a>{" "}
          / 국번없이 182)
        </li>
      </ul>
    </section>

    <section className="doc-section doc-addendum">
      <h2>부칙</h2>
      <p>본 개인정보처리방침은 2026년 04월 06일부터 적용됩니다.</p>
    </section>
  </div>
);

const terms_2026_04_06: React.ReactNode = (
  <div className="doc-body">
    <h1 className="doc-title">이용약관</h1>
    <section className="doc-section">
      <p className="doc-pending">— 보류 —</p>
    </section>
  </div>
);

export const sections: Section[] = [
  {
    id: "terms",
    title: "이용약관",
    versions: [
      {
        date: "2026-04-06",
        content: terms_2026_04_06,
      },
    ],
  },
  {
    id: "privacy",
    title: "개인정보처리방침",
    versions: [
      {
        date: "2026-04-06",
        content: privacy_2026_04_06,
      },
    ],
  },
];
