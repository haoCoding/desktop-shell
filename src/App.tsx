import { useState } from "react";
import { useTranslation } from "react-i18next";
import { pages } from "./pages";
import { TitleBar } from "./TitleBar";

export function App() {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(pages[0]);

  return (
    <>
      <TitleBar />
      <div className="body">
        <nav className="sidebar">
          {pages.map((page) => (
            <button
              key={page.id}
              aria-current={page === current ? "page" : undefined}
              onClick={() => setCurrent(page)}
            >
              <page.icon size={18} />
              {t(`nav.${page.id}`)}
            </button>
          ))}
        </nav>
        <main>
          <h1>{t(`nav.${current.id}`)}</h1>
          <current.component />
        </main>
      </div>
    </>
  );
}
