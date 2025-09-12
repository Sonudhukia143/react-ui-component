import { useState } from 'react';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(col.key);
      setSortAsc(true);
    }
  };

  const sortedData = sortKey
    ? [...data].sort((a, b) => {
  if (String(a[sortKey!]) < String(b[sortKey!])) return sortAsc ? -1 : 1;
  if (String(a[sortKey!]) > String(b[sortKey!])) return sortAsc ? 1 : -1;
        return 0;
      })
    : data;

  const toggleSelect = (row: T) => {
    let updated: T[];
    if (selectedRows.includes(row)) {
      updated = selectedRows.filter((r) => r !== row);
    } else {
      updated = selectable ? [...selectedRows, row] : [row];
    }
    setSelectedRows(updated);
  if (onRowSelect) onRowSelect(updated);
  };

  return (
    <div className="overflow-x-auto w-full max-w-lg">
      {loading ? (
        <div className="p-4 text-center">Loading...</div>
      ) : (
        <table className="min-w-full border border-gray-200">
          <thead>
            <tr>
              {selectable && <th className="border p-2">Select</th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="border p-2 cursor-pointer select-none"
                  onClick={() => handleSort(col)}
                >
                  {col.title}{' '}
                  {col.sortable && (sortKey === col.key ? (sortAsc ? '▲' : '▼') : '⇅')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="text-center p-4">
                  No data available
                </td>
              </tr>
            ) : (
              sortedData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  {selectable && (
                    <td className="border p-2 text-center">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row)}
                        onChange={() => toggleSelect(row)}
                        aria-label="Select row"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="border p-2">
                      {String(row[col.dataIndex])}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
