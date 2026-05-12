import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type RowSelectionState,
  type SortingState,
} from '@tanstack/react-table'
import { useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, ChevronsUpDown, ChevronDown, ChevronUp } from 'lucide-react'
import { Skeleton } from '@/components/ui/Skeleton'
import { cn } from '@/utils/cn'
import styles from './DataTable.module.scss'

export interface DataTableProps<TData> {
  data: TData[]
  columns: ColumnDef<TData>[]
  isLoading?: boolean
  emptyState?: ReactNode
  rowSelection?: RowSelectionState
  onRowSelectionChange?: (state: RowSelectionState) => void
  getRowId?: (row: TData, index: number) => string
  pageSize?: number
}

export function DataTable<TData>({
  data,
  columns,
  isLoading,
  emptyState,
  rowSelection,
  onRowSelectionChange,
  getRowId,
  pageSize = 10,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    state: { sorting, rowSelection: rowSelection ?? {} },
    onSortingChange: setSorting,
    onRowSelectionChange: (updater) => {
      if (!onRowSelectionChange) return
      const next = typeof updater === 'function' ? updater(rowSelection ?? {}) : updater
      onRowSelectionChange(next)
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
    getRowId,
    enableRowSelection: !!onRowSelectionChange,
  })

  if (isLoading) {
    return (
      <div className={styles.wrapper}>
        <table className={styles.table}>
          <thead className={styles.head}>
            <tr>
              {columns.map((_, i) => (
                <th key={i} className={styles.headerCell}>
                  <Skeleton width={80} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, r) => (
              <tr key={r}>
                {columns.map((_c, c) => (
                  <td key={c} className={styles.cell}>
                    <Skeleton width="80%" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (!data.length) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.empty}>{emptyState ?? 'No data to display.'}</div>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead className={styles.head}>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => {
                const canSort = header.column.getCanSort()
                const sortDir = header.column.getIsSorted()
                return (
                  <th
                    key={header.id}
                    className={cn(styles.headerCell, canSort && styles['headerCell--sortable'])}
                    onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                  >
                    <span className={styles.headerInner}>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {canSort &&
                        (sortDir === 'asc' ? (
                          <ChevronUp size={14} />
                        ) : sortDir === 'desc' ? (
                          <ChevronDown size={14} />
                        ) : (
                          <ChevronsUpDown size={14} />
                        ))}
                    </span>
                  </th>
                )
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className={cn(styles.row, row.getIsSelected() && styles['row--selected'])}
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className={styles.cell}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.footer}>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>
          {table.getFilteredRowModel().rows.length} rows · Page {table.getState().pagination.pageIndex + 1}{' '}
          of {table.getPageCount() || 1}
        </span>
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className={styles.pageBtn}
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
