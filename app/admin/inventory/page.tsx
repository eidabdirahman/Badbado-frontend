'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockInventory = [
  { id: 1, item: 'Food Packages', quantity: 500, location: 'Warehouse A', status: 'Available' },
  { id: 2, item: 'Medical Kits', quantity: 200, location: 'Warehouse B', status: 'Low Stock' },
  { id: 3, item: 'Water Purification Tablets', quantity: 1000, location: 'Warehouse A', status: 'Available' },
];

const columns = [
  { key: 'item' as const, header: 'Item' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'location' as const, header: 'Location' },
  { key: 'status' as const, header: 'Status' },
];

export default function AdminInventoryPage() {
  return (
    <div>
      <PageHeader
        title="Inventory Management"
        description="Track and manage aid inventory"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockInventory} columns={columns} />
      </div>
    </div>
  );
}