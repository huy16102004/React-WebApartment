import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { ApartmentTypeFormDialog } from './-component/form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'

export const Route = createFileRoute('/(admin)/typeapartment/')({
  component: RouteComponent,
})

const mockTypeApartment = [
  {
    id: '1',
    name: 'Căn hộ studio',
    description: 'Căn hộ nhỏ gọn, thường có một phòng chính kết hợp phòng ngủ và phòng khách.',
  },
  {
    id: '2',
    name: 'Căn hộ một phòng ngủ',
    description: 'Căn hộ với một phòng ngủ riêng biệt, phù hợp cho cá nhân hoặc cặp đôi.',
  },
  {
    id: '3',
    name: 'Căn hộ hai phòng ngủ',
    description: 'Căn hộ có hai phòng ngủ, thích hợp cho gia đình nhỏ hoặc nhóm bạn.',
  },
]

function RouteComponent() {
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apartments, setApartments] = useState(mockTypeApartment)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'add' | 'edit' | null>(null)
  const [selectedApartment, setSelectedApartment] = useState<typeof mockTypeApartment[0] | null>(null)
  
  const filteredApartments = apartments.filter((apt) =>
    apt.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setSearch(e.currentTarget.value)
    }
  }

  const handleAdd = () => {
    setSelectedApartment(null)
    setDialogMode('add')
    setDialogOpen(true)
  }

  const handleEdit = (apartment: typeof mockTypeApartment[0]) => {
    setSelectedApartment(apartment)
    setDialogMode('edit')
    setDialogOpen(true)
  }

  const handleDeleteClick = (apartment: typeof mockTypeApartment[0]) => {
    if (confirm(`Bạn có chắc chắn muốn xóa loại căn hộ "${apartment.name}"?`)) {
      setApartments(prev => prev.filter(apt => apt.id !== apartment.id))
    }
  }

  const handleFormSubmit = (data: { name: string; description: string }) => {
    if (dialogMode === 'add') {
      const newApartment = {
        id: String(apartments.length + 1),
        ...data,
      }
      setApartments(prev => [...prev, newApartment])
    } else if (dialogMode === 'edit' && selectedApartment) {
      setApartments(prev =>
        prev.map(apt => apt.id === selectedApartment.id ? { ...apt, ...data } : apt)
      )
    }
    setDialogOpen(false)
  }

  return (
    <div className="mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Quản lý loại căn hộ</h1>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm theo tên loại căn hộ (Enter để tìm)..."
                onKeyDown={handleSearchKeyPress}
                defaultValue={search}
                className="pl-9"
              />
            </div>
            <Button onClick={handleAdd}>
              <Plus className="mr-2 h-4 w-4" />
              Thêm mới loại căn hộ
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border rounded-lg relative">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">STT</TableHead>
                  <TableHead>Tên loại căn hộ</TableHead>
                  <TableHead>Mô tả</TableHead>
                  <TableHead className="text-right w-32">Hành động</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-4 w-8" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-32" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-64" />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Skeleton className="h-8 w-8 rounded-md" />
                          <Skeleton className="h-8 w-8 rounded-md" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : filteredApartments.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center py-8 text-muted-foreground"
                    >
                      Không tìm thấy loại căn hộ nào
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredApartments.map((apt, index) => (
                    <TableRow key={apt.id}>
                      <TableCell className="font-medium">{index + 1}</TableCell>
                      <TableCell className="font-semibold">
                        {apt.name}
                      </TableCell>
                      <TableCell>
                        <span className="whitespace-pre-wrap">
                          {apt.description}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(apt)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteClick(apt)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <ApartmentTypeFormDialog
        open={dialogOpen}
        mode={dialogMode}
        apartmentType={selectedApartment}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  )
}
