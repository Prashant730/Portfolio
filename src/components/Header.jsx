import PillNav from './PillNav';
import { useMemo } from 'react';

export default function Header({
  navItems,
  activeSection,
  scrollToSection,
  darkMode,
  toggleTheme,
}) {
  const items = useMemo(() => navItems.map((section) => ({
    label: section.charAt(0).toUpperCase() + section.slice(1),
    href: `#${section}`,
    onClick: () => scrollToSection(section)
  })), [navItems, scrollToSection]);

  // Custom gradient green theme
  const baseColor = 'linear-gradient(to right, #16a34a, #4ade80)';
  const pillColor = 'var(--bg-secondary)';
  const hoveredTextColor = '#ffffff';
  const pillTextColor = 'var(--text-primary)';

  return (
    <header className="sticky top-0 z-[100] w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex justify-center items-center py-4 pointer-events-none" role="banner">
      <div className="pointer-events-auto">
        <PillNav
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          items={items}
          activeHref={`#${activeSection}`}
          baseColor={baseColor}
          pillColor={pillColor}
          hoveredPillTextColor={hoveredTextColor}
          pillTextColor={pillTextColor}
          className="shadow-lg"
        />
      </div>
    </header>
  );
}
