/**
 * Layout Selector Component
 * Allows users to select from all 8 layouts
 */

import { useLayout } from '@/layouts/LayoutProvider';
import { getAllLayoutNames, getLayout } from '@/layouts';
import './LayoutSelector.css';

/**
 * LayoutSelector component
 * Displays all available layouts with visual previews
 */
export function LayoutSelector(): JSX.Element {
  const { layout, setLayout } = useLayout();
  const layoutNames = getAllLayoutNames();

  return (
    <div className="layout-selector">
      <h3 className="layout-selector__title">Select Layout</h3>
      <div className="layout-selector__grid">
        {layoutNames.map((layoutName) => {
          const layoutConfig = getLayout(layoutName);
          const isActive = layout.name === layoutName;

          return (
            <button
              key={layoutName}
              className={`layout-selector__item ${isActive ? 'layout-selector__item--active' : ''}`}
              onClick={() => setLayout(layoutName)}
              type="button"
              title={layoutConfig.description}
            >
              <div className="layout-selector__preview">
                <div className={`layout-selector__preview-box layout-selector__preview-box--${layoutName}`}>
                  {/* Visual representation of layout structure */}
                  {layoutName === 'tabbed' && (
                    <>
                      <div className="layout-selector__preview-tabs">
                        <div className="layout-selector__preview-tab" />
                        <div className="layout-selector__preview-tab layout-selector__preview-tab--active" />
                        <div className="layout-selector__preview-tab" />
                      </div>
                      <div className="layout-selector__preview-content" />
                    </>
                  )}
                  {layoutName === 'sidebar' && (
                    <>
                      <div className="layout-selector__preview-sidebar" />
                      <div className="layout-selector__preview-content" />
                    </>
                  )}
                  {layoutName === 'card-grid' && (
                    <div className="layout-selector__preview-grid">
                      <div className="layout-selector__preview-card" />
                      <div className="layout-selector__preview-card" />
                      <div className="layout-selector__preview-card" />
                      <div className="layout-selector__preview-card" />
                    </div>
                  )}
                  {layoutName === 'single-page' && (
                    <div className="layout-selector__preview-sections">
                      <div className="layout-selector__preview-section" />
                      <div className="layout-selector__preview-section" />
                      <div className="layout-selector__preview-section" />
                    </div>
                  )}
                  {layoutName === 'split-view' && (
                    <div className="layout-selector__preview-split">
                      <div className="layout-selector__preview-column" />
                      <div className="layout-selector__preview-column" />
                    </div>
                  )}
                  {layoutName === 'accordion' && (
                    <div className="layout-selector__preview-accordion">
                      <div className="layout-selector__preview-accordion-item" />
                      <div className="layout-selector__preview-accordion-item" />
                      <div className="layout-selector__preview-accordion-item" />
                    </div>
                  )}
                  {layoutName === 'dashboard' && (
                    <div className="layout-selector__preview-dashboard">
                      <div className="layout-selector__preview-widget" />
                      <div className="layout-selector__preview-widget" />
                      <div className="layout-selector__preview-widget" />
                    </div>
                  )}
                  {layoutName === 'floating-panels' && (
                    <div className="layout-selector__preview-floating">
                      <div className="layout-selector__preview-panel" />
                    </div>
                  )}
                  {layoutName === 'command-center' && (
                    <div className="layout-selector__preview-command">
                      <div className="layout-selector__preview-bar" />
                      <div className="layout-selector__preview-grid">
                        <div className="layout-selector__preview-box" />
                        <div className="layout-selector__preview-box" />
                        <div className="layout-selector__preview-box" />
                        <div className="layout-selector__preview-box" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <span className="layout-selector__label">{layoutConfig.displayName}</span>
              {isActive && <span className="layout-selector__check">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
