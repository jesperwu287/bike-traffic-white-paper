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
 *
 * Numbered sections (##) are collapsible groups holding their ### subheadings;
 * a ### heading with #### subheadings becomes a nested group of its own.
 */

/**
 * Link to a heading anchor in the paper.
 * @param {string} label
 * @param {string} anchor
 */
const link = (label, anchor) => ({type: 'link', label, href: `${PAPER}#${anchor}`});

/**
 * Collapsible group of links.
 * @param {string} label
 * @param {object[]} items
 */
const group = (label, items) => ({type: 'category', label, collapsed: true, items});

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
    group('1. Introduction', [
      link('Background', 'intro-background'),
      link('The Problem', 'intro-problem'),
      link('Our Approach', 'intro-approach'),
      link('Objectives', 'objectives'),
    ]),
    group('2. Infrastructure & Growth', [
      link('Campus Growth', 'campus-growth'),
      link('Existing University Efforts', 'existing-efforts'),
      link('Dependence on Bicycles', 'bike-dependence'),
    ]),
    group('3. Accidents & Underreporting', [
      link('Reported Collisions in Isla Vista', 'reported-collisions'),
      link('High-Risk Intersections', 'high-risk-intersections'),
      link('Underreporting', 'underreporting'),
    ]),
    group('4. Student Survey', [
      link('Goals', 'survey-goals'),
      link('Respondent Demographics', 'survey-demographics'),
      link('Commuting Habits and Cycling Experience', 'survey-commuting'),
      link('Accident Frequency and Types', 'survey-accidents'),
      link('Perceived Safety at Campus Intersections', 'survey-perceived-safety'),
      link('Student Experiences and Observations', 'survey-written'),
    ]),
    group('5. Problems & Solutions', [
      link('Why Focus on Intersections?', 'why-intersections'),
      link('Poor Visibility', 'visibility'),
      link('Infrastructure Maintenance', 'maintenance'),
      link('Traffic Management', 'traffic-management'),
      link('Road Design', 'road-design'),
    ]),
    group('6. Conclusion', [
      link('Summary', 'summary'),
      link('Recommendations', 'recommendations'),
      link('Call to Action', 'call-to-action'),
    ]),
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
