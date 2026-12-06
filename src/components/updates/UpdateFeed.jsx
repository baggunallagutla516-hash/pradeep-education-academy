import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDateTime } from '../../utils/quizFormat';
import { getErrorMessage } from '../../utils/errors';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { UnreadStar } from './UnreadStar';

export function UpdateFeed({ items, total, status, onMarkAll }) {
  const [marking, setMarking] = useState(false);
  const [markError, setMarkError] = useState('');

  async function handleMarkAll() {
    setMarking(true);
    setMarkError('');
    try {
      await onMarkAll();
    } catch (err) {
      setMarkError(getErrorMessage(err, 'Could not mark updates as read.'));
    } finally {
      setMarking(false);
    }
  }

  return (
    <section className="mb-8" aria-label="Updated notifications">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-xl font-extrabold uppercase tracking-wide text-ink-900">
              Updates
            </h2>
            {total > 0 ? <UnreadStar count={total} /> : null}
          </div>
          {total > 0 ? (
            <Button variant="ghost" size="sm" onClick={handleMarkAll} loading={marking}>
              Mark all read
            </Button>
          ) : null}
        </div>

        {status === 'loading' ? (
          <p className="mt-3 text-sm text-ink-900/60">Checking for new updates…</p>
        ) : null}
        {status === 'error' ? (
          <p className="mt-3 text-sm text-red-700">Could not load updates.</p>
        ) : null}
        {status === 'ready' && items.length === 0 ? (
          <p className="mt-3 text-sm text-ink-900/60">No new updates.</p>
        ) : null}

        {items.length > 0 ? (
          <ul className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={`${item.contentType}-${item.id}`}>
                <Link
                  to={item.to}
                  className="flex items-start gap-3 rounded-2xl border border-ink-900/8 bg-sand-50 px-3 py-2.5 transition hover:border-red-200"
                >
                  <span
                    className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full bg-gradient-to-b from-yellow-200 to-orange-400 shadow-[0_0_0_2px_rgba(253,224,71,0.8)]"
                    aria-hidden
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-ink-900">{item.title}</span>
                    <span className="mt-0.5 block text-xs text-ink-900/55">
                      <span className="font-semibold text-yellow-600">{item.label}</span>
                      {item.updatedAt ? ` · ${formatDateTime(item.updatedAt)}` : ''}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        {total > items.length ? (
          <p className="mt-3 text-xs text-ink-900/55">
            Showing the latest {items.length} of {total}. The rounds on each section include the rest.
          </p>
        ) : null}
        {markError ? <p className="mt-2 text-sm text-red-700">{markError}</p> : null}
      </Card>
    </section>
  );
}
