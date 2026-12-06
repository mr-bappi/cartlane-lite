import React from 'react';
import { cn } from '../../lib/utils.js';

export function DataTable({ columns = [], rows = [], getRowKey, emptyState, className, tableClassName }) {
  const hasRows = rows.length > 0;

  return (
    <div className={cn('cartlane-ui-data-table', className)}>
      <div className="cartlane-ui-data-table__scroller">
        <table className={cn('cartlane-ui-data-table__table', tableClassName)}>
          <thead className="cartlane-ui-data-table__head">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn('cartlane-ui-data-table__header-cell cartlane-type-label', column.headerClassName)}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="cartlane-ui-data-table__body">
            {hasRows && rows.map((row, rowIndex) => (
              <tr key={getRowKey ? getRowKey(row, rowIndex) : row.id || rowIndex}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn('cartlane-ui-data-table__cell cartlane-type-body', column.cellClassName)}
                  >
                    {column.render ? column.render(row, rowIndex) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
            {!hasRows ? (
              <tr>
                <td colSpan={Math.max(columns.length, 1)} className="cartlane-ui-data-table__empty">
                  {emptyState}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
