import React from 'react';
import { Info } from 'lucide-react';
import type { PageStatus } from '../lib/navigation';

// Honest-labelling banner for pages/tabs that are preview content rather
// than database-backed. Rendered by MainLayout from navigation.ts status,
// so the label can never disagree with the sidebar/search badges.
export const DemoBanner: React.FC<{ status: PageStatus }> = ({ status }) => (
  <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
    <Info className="w-4 h-4 flex-shrink-0 mt-px text-amber-600" />
    <p>
      <span className="font-bold">{status === 'demo' ? 'Demo content.' : 'Partially demo.'}</span>{' '}
      {status === 'demo'
        ? 'This section is a preview only — nothing here is saved to the database yet.'
        : 'Some panels on this page are live database data; others are preview-only and are not saved yet.'}
    </p>
  </div>
);
