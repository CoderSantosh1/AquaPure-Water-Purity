import { StrictMode, type ComponentType, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import theme from "../theme.json";
import content from "../content.json";
import "./styles.css";

const modules = import.meta.glob<{ default: ComponentType<{ data?: Record<string, unknown> }> }>(
  "../components/*/*.tsx",
  { eager: true },
);

function App() {
  const sections = content.sections as Record<string, Record<string, Record<string, unknown>>>;
  const variants = theme.sectionVariants as Record<string, string>;
  return (
    <main data-site-theme-root style={theme.variables as CSSProperties}>
      {theme.homeSectionOrder.map((name) => {
        const key = variants[name];
        const Section = modules[`../components/${key}/${key}.tsx`]?.default;
        return Section ? <Section key={name} data={sections[name]?.[key]} /> : null;
      })}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
