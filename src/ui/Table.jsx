import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './cn';
import { IconButton } from './Button';

// Static strings so Tailwind can see them (dynamic class names aren't generated).
const HIDE = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
  xl: 'hidden xl:table-cell',
};

/**
 * Dense data table.
 * columns: { key, header, render(row), sortValue(row), align, className, hideBelow }
 */
export function DataTable({
  columns,
  rows,
  rowKey,
  onRowClick,
  activeKey,
  loading,
  empty,
  initialSort,
  pageSize,
  skeletonRows = 6,
  className,
}) {
  const [sort, setSort] = useState(initialSort || null);
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    if (!sort || !rows) return rows || [];
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const dir = sort.dir === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = col.sortValue(a);
      const bv = col.sortValue(b);
      if (av === bv) return 0;
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      return av > bv ? dir : -dir;
    });
  }, [rows, sort, columns]);

  const pages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const current = Math.min(page, pages - 1);
  const visible = pageSize ? sorted.slice(current * pageSize, current * pageSize + pageSize) : sorted;

  const toggleSort = (col) => {
    if (!col.sortValue) return;
    setPage(0);
    setSort((s) => (s?.key === col.key ? { key: col.key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key: col.key, dir: 'desc' }));
  };

  const hide = (c) => HIDE[c.hideBelow] || '';

  return (
    <div className={cn('min-w-0', className)}>
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
                    className={cn(
                      'sticky top-0 z-10 h-8 whitespace-nowrap border-b border-line bg-surface px-3 text-left text-2xs font-medium uppercase tracking-[0.06em] text-ink-3 first:pl-4 last:pr-4',
                      c.align === 'right' && 'text-right',
                      hide(c)
                    )}
                  >
                    {c.sortValue ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(c)}
                        className={cn('inline-flex items-center gap-1 uppercase hover:text-ink', active && 'text-ink', c.align === 'right' && 'flex-row-reverse')}
                      >
                        {c.header}
                        {active ? (sort.dir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />) : <span className="w-3" />}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: skeletonRows }).map((_, i) => (
                  <tr key={i}>
                    {columns.map((c) => (
                      <td key={c.key} className={cn('h-11 border-b border-line px-3 first:pl-4 last:pr-4', hide(c))}>
                        <div className="skeleton h-3.5" style={{ width: `${45 + ((i * 7 + c.key.length * 11) % 45)}%` }} />
                      </td>
                    ))}
                  </tr>
                ))
              : visible.map((row) => {
                  const k = rowKey(row);
                  return (
                    <tr
                      key={k}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      onKeyDown={onRowClick ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onRowClick(row)) : undefined}
                      tabIndex={onRowClick ? 0 : undefined}
                      className={cn(
                        'group transition-colors',
                        onRowClick && 'cursor-pointer hover:bg-ink/[0.025] focus-visible:bg-accent/[0.05] focus-visible:outline-none',
                        activeKey === k && 'bg-accent/[0.06] hover:bg-accent/[0.08]'
                      )}
                    >
                      {columns.map((c) => (
                        <td
                          key={c.key}
                          className={cn(
                            'h-11 border-b border-line px-3 align-middle text-ink first:pl-4 last:pr-4 group-last:border-b-0',
                            c.align === 'right' && 'text-right',
                            c.className,
                            hide(c)
                          )}
                        >
                          {c.render ? c.render(row) : row[c.key]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
      {!loading && sorted.length === 0 && empty}
      {pageSize && !loading && sorted.length > pageSize && (
        <div className="flex items-center justify-between border-t border-line px-4 py-2 text-xs text-ink-3">
          <span className="num">
            {current * pageSize + 1}–{Math.min(sorted.length, (current + 1) * pageSize)} of {sorted.length}
          </span>
          <div className="flex items-center gap-1">
            <IconButton size="sm" icon={ChevronLeft} label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)} />
            <IconButton size="sm" icon={ChevronRight} label="Next page" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} />
          </div>
        </div>
      )}
    </div>
  );
}
