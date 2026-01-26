import { useState, useMemo } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PurchaseRequest } from '@/data/purchaseRequests'

interface TableProps {
  data: PurchaseRequest[]
}

export default function PurchaseRequestTable({ data }: TableProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Filter data based on search
  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.requisitionEmployee
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        item.number.toString().includes(searchQuery) ||
        item.status.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [data, searchQuery])

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const displayedData = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage,
  )

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  // Get status badge styling
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-success text-white'
      case 'Purchased':
        return 'bg-warning text-white'
      default:
        return 'bg-gray-200 text-gray-900'
    }
  }

  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl border border-gray-200 dark:border-dark-border shadow-md overflow-hidden">
      {/* Search bar */}
      <div className="p-4 border-b border-gray-200 dark:border-dark-border">
        <div className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-dark-surface-hover focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-200 dark:focus-within:ring-primary-700 transition-all w-full md:w-80">
          <Search
            size={18}
            className="text-gray-500 dark:text-dark-secondary"
          />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            className="flex-1 bg-transparent outline-none text-sm text-gray-900 dark:text-dark-primary placeholder-gray-500 dark:placeholder-dark-secondary"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <table className="w-full min-w-max">
          <thead>
            <tr className="bg-gray-50 dark:bg-dark-surface-hover border-b border-gray-200 dark:border-dark-border">
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-left">
                <span className="text-xs font-semibold text-gray-600 dark:text-dark-secondary uppercase tracking-wide">
                  Transaction Date
                </span>
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-center">
                <span className="text-xs font-semibold text-gray-600 dark:text-dark-secondary uppercase tracking-wide">
                  Number
                </span>
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-left">
                <span className="text-xs font-semibold text-gray-600 dark:text-dark-secondary uppercase tracking-wide">
                  Requisition Employee
                </span>
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-left hidden lg:table-cell">
                <span className="text-xs font-semibold text-gray-600 dark:text-dark-secondary uppercase tracking-wide">
                  Description
                </span>
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right">
                <span className="text-xs font-semibold text-gray-600 dark:text-dark-secondary uppercase tracking-wide">
                  Due Date
                </span>
              </th>
              <th className="px-4 sm:px-6 py-3 sm:py-4 text-right">
                <span className="text-xs font-semibold text-gray-600 dark:text-dark-secondary uppercase tracking-wide">
                  Status
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
            {displayedData.length > 0 ? (
              displayedData.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-gray-50 dark:hover:bg-dark-surface-hover transition-colors duration-200"
                >
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-dark-primary font-medium">
                    {formatDate(row.transactionDate)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-dark-primary font-medium text-center">
                    {row.number}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-dark-primary">
                    {row.requisitionEmployee}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-dark-primary">
                    {row.description}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-dark-primary text-right">
                    {formatDate(row.dueDate)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span
                      className={cn(
                        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-colors',
                        getStatusStyles(row.status),
                      )}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 sm:px-6 py-6 sm:py-8 text-center"
                >
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-secondary">
                    No data found
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 dark:border-dark-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <label
            htmlFor="items-per-page"
            className="text-sm text-gray-700 dark:text-dark-secondary"
          >
            Rows per page:
          </label>
          <select
            id="items-per-page"
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value))
              setCurrentPage(1)
            }}
            className="px-3 py-1.5 text-sm border border-gray-200 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface text-gray-900 dark:text-dark-primary focus:border-primary-500 focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-700 transition-all outline-none"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

        <p className="text-sm text-gray-500 dark:text-dark-secondary">
          From {filteredData.length} data
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-surface text-gray-700 dark:text-dark-secondary hover:bg-gray-100 dark:hover:bg-dark-surface-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm text-gray-700 dark:text-dark-secondary">
            Page {currentPage} of {totalPages || 1}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(totalPages, prev + 1))
            }
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-2 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-surface text-gray-700 dark:text-dark-secondary hover:bg-gray-100 dark:hover:bg-dark-surface-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
