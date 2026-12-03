// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/bike-safety';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents (a "default template" left sidebar), instead of a doc-nav
 * sidebar on the left plus a separate on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in whitepaper.md. If you rename a heading's anchor, change it here too.
 */

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'bike-safety',
      label: 'Decreasing Bike Accidents at UCSB and Isla Vista',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    {type: 'link', label: '1. Introduction', href: `${PAPER}#introduction`},
    {type: 'link', label: '2. Infrastructure & Growth', href: `${PAPER}#growth`},
    {type: 'link', label: '3. Scope of the Problem', href: `${PAPER}#scope`},
    {type: 'link', label: '4. Student Survey', href: `${PAPER}#survey`},
    {type: 'link', label: '5. Current Issues', href: `${PAPER}#issues`},
    {type: 'link', label: '6. Proposed Solutions', href: `${PAPER}#solutions`},
    {type: 'link', label: '7. Conclusion', href: `${PAPER}#conclusion`},
    {
      type: 'link',
      label: 'Appendix A',
      href: `${PAPER}#appendix-a`,
      className: 'sidebar-contents-minor',
    },
    {
      type: 'link',
      label: 'References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
