import React from 'react';
import { cn } from '../../lib/utils.js';

export function DataTable({ columns = [], rows = [], getRowKey, emptyState, className, tableClassName }) {
  const hasRows = rows.length > 0;

  return (
    <div className={cn('overflow-hidden rounded-2xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)]', className)}>
      <div className="overflow-x-auto">
        <table className={cn('min-w-full divide-y divide-[var(--cartlane-color-border-soft)]', tableClassName)}>
          <thead className="bg-[color:var(--cartlane-color-surface-subtle)]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn('cartlane-type-label px-4 py-3 text-left text-[color:var(--cartlane-color-text-muted)]', column.headerClassName)}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--cartlane-color-border-soft)] bg-[color:var(--cartlane-color-surface)]">
            {hasRows && rows.map((row, rowIndex) => (
              <tr key={getRowKey ? getRowKey(row, rowIndex) : row.id || rowIndex}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn('cartlane-type-body px-4 py-3 text-[color:var(--cartlane-color-text-secondary)]', column.cellClassName)}>
                    {column.render ? column.render(row, rowIndex) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
            {!hasRows && (
              <tr>
                <td colSpan={Math.max(columns.length, 1)} className="px-4 py-8 text-center text-[color:var(--cartlane-color-text-muted)]">
                  {emptyState}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
