import { useState } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { sections } from "./data/terms";
import "./App.css";

function DocPage() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const section = sections.find((s) => s.id === sectionId);

  const [selectedDate, setSelectedDate] = useState(
    section?.versions[0].date ?? ""
  );

  if (!section) return <Navigate to="/privacy" replace />;

  const activeVersion =
    section.versions.find((v) => v.date === selectedDate) ??
    section.versions[0];

  return (
    <>
      <div className="version-bar">
        <span className="version-label">버전</span>
        <select
          className="version-select"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        >
          {section.versions.map((v) => (
            <option key={v.date} value={v.date}>
              {v.date}
            </option>
          ))}
        </select>
      </div>

      <main className="doc-container">{activeVersion.content}</main>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <span className="app-logo">UDY</span>
        <span className="app-header-sub">우리집은어디에</span>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/privacy" replace />} />
        <Route path="/:sectionId" element={<DocPage />} />
      </Routes>

      <footer className="app-footer">
        <p>© 스튜디오 TYS · tysnudy@gmail.com</p>
      </footer>
    </div>
  );
}

export default App;
