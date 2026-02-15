const Documentation = () => {
  return (
    <div className="h-[calc(100vh-140px)] sm:h-[calc(100vh-160px)] md:h-[calc(100vh-180px)] bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
      <div className="h-full overflow-y-auto p-4 sm:p-6 md:p-8 lg:p-12">
        <div className="max-w-4xl mx-auto">{/* Header */}
          <div className="mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 sm:mb-3">
              CSS Positioning Guide
            </h1>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg">
              Master CSS positioning with this comprehensive guide. Learn how different position values work and when to use them.
            </p>
          </div>

          {/* Static */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              position: static
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-slate-700 leading-relaxed">
                The default positioning for all elements. Elements flow naturally in the document according to the normal document flow.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Key Points</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Not affected by top, right, bottom, left properties</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Elements stack vertically by default (block elements)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Inline elements flow horizontally</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-900 rounded-lg p-4">
                <pre className="text-emerald-400 text-sm font-mono overflow-x-auto">
{`.element {
  position: static; /* default value */
}`}
                </pre>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Use Case:</span> When you want elements to follow the normal document flow without any special positioning.
                </p>
              </div>
            </div>
          </section>

          {/* Relative */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              position: relative
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-slate-700 leading-relaxed">
                Positions the element relative to its normal position. The element still occupies space in the document flow.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Key Points</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Can be offset using top, right, bottom, left</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Original space is preserved in the layout</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Creates a positioning context for absolutely positioned children</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Other elements are not affected by the offset</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-900 rounded-lg p-4">
                <pre className="text-emerald-400 text-sm font-mono overflow-x-auto">
{`.element {
  position: relative;
  top: 20px;    /* moves down 20px */
  left: 30px;   /* moves right 30px */
}`}
                </pre>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Use Case:</span> Slight adjustments to element position, or creating a positioning context for absolute children (like dropdown menus, tooltips).
                </p>
              </div>
            </div>
          </section>

          {/* Absolute */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              position: absolute
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-slate-700 leading-relaxed">
                Removes the element from the normal document flow. Positioned relative to its nearest positioned ancestor (not static).
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Key Points</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Does not occupy space in the layout</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Positioned relative to nearest positioned ancestor</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>If no positioned ancestor, uses the document body</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Can be positioned using top, right, bottom, left</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Other elements flow as if it doesn't exist</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-900 rounded-lg p-4">
                <pre className="text-emerald-400 text-sm font-mono overflow-x-auto">
{`.parent {
  position: relative; /* positioning context */
}

.child {
  position: absolute;
  top: 0;
  right: 0;  /* positioned at top-right of parent */
}`}
                </pre>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Use Case:</span> Overlays, modals, tooltips, badges, icons positioned within containers, dropdown menus.
                </p>
              </div>
            </div>
          </section>

          {/* Fixed */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              position: fixed
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-slate-700 leading-relaxed">
                Removes the element from the document flow and positions it relative to the viewport. Stays in place when scrolling.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Key Points</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Positioned relative to the browser viewport</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Stays in the same position when scrolling</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Does not occupy space in the layout</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Always visible (unless scrolled out of viewport bounds)</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-900 rounded-lg p-4">
                <pre className="text-emerald-400 text-sm font-mono overflow-x-auto">
{`.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;  /* sticky header */
}

.fab-button {
  position: fixed;
  bottom: 20px;
  right: 20px;  /* floating action button */
}`}
                </pre>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Use Case:</span> Fixed headers/footers, floating action buttons, chat widgets, cookie banners, back-to-top buttons.
                </p>
              </div>
            </div>
          </section>

          {/* Sticky */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              position: sticky
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-slate-700 leading-relaxed">
                A hybrid of relative and fixed positioning. Acts like relative until a scroll threshold is met, then becomes fixed.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Key Points</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Toggles between relative and fixed based on scroll position</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Requires at least one of: top, right, bottom, left</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Sticks within its containing block</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Occupies space in the document flow</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-900 rounded-lg p-4">
                <pre className="text-emerald-400 text-sm font-mono overflow-x-auto">
{`.table-header {
  position: sticky;
  top: 0;  /* sticks to top when scrolling */
  background: white;
  z-index: 10;
}`}
                </pre>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Use Case:</span> Table headers, section headings, sidebars that stick while scrolling, navigation that becomes fixed on scroll.
                </p>
              </div>
            </div>
          </section>

          {/* Z-Index */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              z-index Property
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-slate-700 leading-relaxed">
                Controls the stacking order of positioned elements. Higher values appear on top of lower values.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Key Points</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Only works on positioned elements (not static)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Can be positive, negative, or zero</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Creates stacking contexts</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>Default value is auto (same as 0)</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-900 rounded-lg p-4">
                <pre className="text-emerald-400 text-sm font-mono overflow-x-auto">
{`.modal-overlay {
  position: fixed;
  z-index: 1000;
}

.modal-content {
  position: relative;
  z-index: 1001;  /* appears above overlay */
}`}
                </pre>
              </div>
            </div>
          </section>

          {/* Quick Reference */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              Quick Reference Table
            </h2>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold">Position</th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold">Document Flow</th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold">Positioned Relative To</th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold">Scrolls?</th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm">
                  <tr className="border-b border-slate-200">
                    <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-semibold text-slate-900">static</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">In flow</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">N/A</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Yes</td>
                  </tr>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-semibold text-slate-900">relative</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">In flow</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Itself</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Yes</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-semibold text-slate-900">absolute</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Out of flow</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Nearest positioned ancestor</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Yes</td>
                  </tr>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-semibold text-slate-900">fixed</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Out of flow</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Viewport</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">No</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-semibold text-slate-900">sticky</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">In flow</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Nearest scrolling ancestor</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-700">Hybrid</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Best Practices */}
          <section className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 pb-2 border-b border-slate-200">
              Best Practices
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">Positioning Context</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  Use <code className="bg-white px-2 py-0.5 rounded text-xs font-mono border border-slate-300">position: relative</code> on parent containers to create a positioning context for absolutely positioned children.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">Performance</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  Fixed and absolute positioning can improve performance by removing elements from the document flow, reducing reflow calculations.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">Mobile Considerations</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  Be careful with fixed positioning on mobile. The viewport can change size when the address bar hides/shows.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">Debugging</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  Use browser DevTools to visualize positioning. Add temporary borders or backgrounds to see element boundaries.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Documentation;
