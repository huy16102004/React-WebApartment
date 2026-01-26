import { Plus } from 'lucide-react'
import DashboardHeader from './DashboardHeader'
import Sidebar from '../Sidebar'
import PurchaseRequestTable from './PurchaseRequestTable'
import { purchaseRequestData } from '@/data/purchaseRequests'

export default function DashboardLayout() {
  const handleAddClick = () => {
    // TODO: Navigate to add form or open modal
    console.log('Add new purchase request')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg flex flex-col">
      {/* Header */}
      <DashboardHeader />

      {/* Layout Wrapper */}
      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 max-w-7xl mx-auto">
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-dark-primary">
                Yêu Cầu Mua Hàng
              </h1>
              <button
                onClick={handleAddClick}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white font-medium text-sm rounded-lg shadow-sm transition-all duration-200 transform hover:scale-98 focus:ring-2 focus:ring-primary-300 dark:focus:ring-primary-600 focus:ring-offset-2 dark:focus:ring-offset-dark-surface whitespace-nowrap"
              >
                <Plus size={18} />
                Thêm Mới
              </button>
            </div>

            {/* Table */}
            <div className="max-w-7xl mx-auto">
              <PurchaseRequestTable data={purchaseRequestData} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
