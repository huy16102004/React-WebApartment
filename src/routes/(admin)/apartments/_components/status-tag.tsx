import { Tag } from 'antd'

export function ApartmentStatusTag({ status }: { status: string }) {
  switch (status) {
    case 'OCCUPIED':
      return <Tag color="green">Đang ở</Tag>
    case 'EMPTY':
      return <Tag color="blue">Trống</Tag>
    case 'MAINTENANCE':
      return <Tag color="orange">Bảo trì</Tag>
    default:
      return <Tag>Không xác định</Tag>
  }
}
