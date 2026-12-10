'use client';

import dynamic from 'next/dynamic';
import { Credit } from './Credit';

/**
 * The spreadsheet is entirely client-side (viewport measurement, keyboard, clipboard,
 * localStorage), so it is rendered only in the browser to avoid hydration mismatches.
 */
const Spreadsheet = dynamic(() => import('./Spreadsheet'), {
  ssr: false,
  loading: () => (
    <main className="boot">
      <h1 className="brand-name">GridCalc</h1>
      <p>Loading…</p>
      <p className="sr-only">
        A spreadsheet that runs in the browser, with a formula engine written from scratch: a lexer, a Pratt parser, an
        evaluator and a dependency graph that recalculates only the cells a change affects, on a virtualized
        100,000 × 100 grid.
      </p>
      <Credit />
    </main>
  ),
});

export default function SpreadsheetApp() {
  return <Spreadsheet />;
}
