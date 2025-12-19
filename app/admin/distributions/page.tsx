'use client';

import { useState, useMemo } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Select from '../../components/Select';
import Button from '../../components/Button';
import { Filter, BarChart3 } from 'lucide-react';

interface Distribution {
  id: number;
  region: string;
  district: string;
  aidType: string;
  quantity: string;
  beneficiaries: number;
  deliveryDate: string;
  status: 'Delivered' | 'In Progress' | 'Pending';
}

interface RegionSummary {
  region: string;
  totalBeneficiaries: number;
  aidTypes: string[];
  distributionCount: number;
}

// Realistic mock data for Somaliland regions
const mockDistributions: Distribution[] = [
  // Maroodi Jeex
  { id: 1, region: 'Maroodi Jeex', district: 'Hargeisa', aidType: 'Water', quantity: '500 Water Kits', beneficiaries: 2500, deliveryDate: '2025-01-15', status: 'Delivered' },
  { id: 2, region: 'Maroodi Jeex', district: 'Hargeisa', aidType: 'Food', quantity: '2000 Food Packages', beneficiaries: 4000, deliveryDate: '2025-01-20', status: 'Delivered' },
  { id: 3, region: 'Maroodi Jeex', district: 'Berbera', aidType: 'Medical Supplies', quantity: '300 Medical Kits', beneficiaries: 1200, deliveryDate: '2025-01-25', status: 'In Progress' },
  { id: 4, region: 'Maroodi Jeex', district: 'Gabiley', aidType: 'Nutrition', quantity: '1500 Nutrition Packs', beneficiaries: 750, deliveryDate: '2025-02-01', status: 'Pending' },

  // Awdal
  { id: 5, region: 'Awdal', district: 'Borama', aidType: 'Water', quantity: '300 Water Kits', beneficiaries: 1500, deliveryDate: '2025-01-10', status: 'Delivered' },
  { id: 6, region: 'Awdal', district: 'Borama', aidType: 'Shelter Materials', quantity: '200 Tents', beneficiaries: 1000, deliveryDate: '2025-01-18', status: 'Delivered' },
  { id: 7, region: 'Awdal', district: 'Zeila', aidType: 'Food', quantity: '1000 Food Packages', beneficiaries: 2000, deliveryDate: '2025-01-28', status: 'In Progress' },

  // Togdheer
  { id: 8, region: 'Togdheer', district: 'Burao', aidType: 'Medical Supplies', quantity: '400 Medical Kits', beneficiaries: 1600, deliveryDate: '2025-01-12', status: 'Delivered' },
  { id: 9, region: 'Togdheer', district: 'Burao', aidType: 'Water', quantity: '600 Water Kits', beneficiaries: 3000, deliveryDate: '2025-01-22', status: 'Delivered' },
  { id: 10, region: 'Togdheer', district: 'Oodweyne', aidType: 'Education', quantity: '500 School Kits', beneficiaries: 2500, deliveryDate: '2025-02-05', status: 'Pending' },

  // Sanaag
  { id: 11, region: 'Sanaag', district: 'Erigavo', aidType: 'Food', quantity: '800 Food Packages', beneficiaries: 1600, deliveryDate: '2025-01-08', status: 'Delivered' },
  { id: 12, region: 'Sanaag', district: 'Erigavo', aidType: 'Water', quantity: '250 Water Kits', beneficiaries: 1250, deliveryDate: '2025-01-30', status: 'In Progress' },
  { id: 13, region: 'Sanaag', district: 'Badhan', aidType: 'Sanitation', quantity: '150 Sanitation Kits', beneficiaries: 600, deliveryDate: '2025-02-10', status: 'Pending' },

  // Sool
  { id: 14, region: 'Sool', district: 'Las Anod', aidType: 'Shelter Materials', quantity: '300 Tents', beneficiaries: 1500, deliveryDate: '2025-01-14', status: 'Delivered' },
  { id: 15, region: 'Sool', district: 'Las Anod', aidType: 'Medical Supplies', quantity: '200 Medical Kits', beneficiaries: 800, deliveryDate: '2025-02-02', status: 'In Progress' },

  // Sahil
  { id: 16, region: 'Sahil', district: 'Berbera', aidType: 'Nutrition', quantity: '800 Nutrition Packs', beneficiaries: 1600, deliveryDate: '2025-01-16', status: 'Delivered' },
  { id: 17, region: 'Sahil', district: 'Berbera', aidType: 'Water', quantity: '400 Water Kits', beneficiaries: 2000, deliveryDate: '2025-02-08', status: 'Pending' },
];

const columns = [
  { key: 'region' as const, header: 'Region' },
  { key: 'district' as const, header: 'District' },
  { key: 'aidType' as const, header: 'Aid Type' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'beneficiaries' as const, header: 'Beneficiaries' },
  { key: 'deliveryDate' as const, header: 'Delivery Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function AdminDistributionsPage() {
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [aidTypeFilter, setAidTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Calculate region summaries
  const regionSummaries: RegionSummary[] = useMemo(() => {
    const summaries: { [key: string]: RegionSummary } = {};

    mockDistributions.forEach(dist => {
      if (!summaries[dist.region]) {
        summaries[dist.region] = {
          region: dist.region,
          totalBeneficiaries: 0,
          aidTypes: [],
          distributionCount: 0
        };
      }

      summaries[dist.region].totalBeneficiaries += dist.beneficiaries;
      summaries[dist.region].distributionCount += 1;

      if (!summaries[dist.region].aidTypes.includes(dist.aidType)) {
        summaries[dist.region].aidTypes.push(dist.aidType);
      }
    });

    return Object.values(summaries).sort((a, b) => b.totalBeneficiaries - a.totalBeneficiaries);
  }, []);

  // Filter distributions
  const filteredDistributions = useMemo(() => {
    return mockDistributions.filter(dist => {
      if (regionFilter !== 'all' && dist.region !== regionFilter) return false;
      if (aidTypeFilter !== 'all' && dist.aidType !== aidTypeFilter) return false;
      if (statusFilter !== 'all' && dist.status !== statusFilter) return false;
      return true;
    });
  }, [regionFilter, aidTypeFilter, statusFilter]);

  // Get unique values for filters
  const regions = [...new Set(mockDistributions.map(d => d.region))].sort();
  const aidTypes = [...new Set(mockDistributions.map(d => d.aidType))].sort();
  const statuses = ['Delivered', 'In Progress', 'Pending'];

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      'Delivered': 'bg-green-100 text-green-800',
      'In Progress': 'bg-yellow-100 text-yellow-800',
      'Pending': 'bg-gray-100 text-gray-800',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  const dataWithFormatted = filteredDistributions.map(dist => ({
    ...dist,
    deliveryDate: new Date(dist.deliveryDate).toLocaleDateString(),
    status: getStatusBadge(dist.status),
  }));

  return (
    <div>
      <PageHeader
        title="Distributions Management"
        description="Oversee and manage all aid distributions across Somaliland regions"
      />

      {/* Region Summary Section */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <BarChart3 className="h-5 w-5 text-gray-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Region Summary</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {regionSummaries.map(summary => (
            <div key={summary.region} className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
              <h3 className="font-semibold text-gray-900 mb-2">{summary.region}</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><strong>{summary.totalBeneficiaries.toLocaleString()}</strong> total beneficiaries</p>
                <p><strong>{summary.distributionCount}</strong> distributions</p>
                <p className="text-xs">
                  <strong>Aid types:</strong> {summary.aidTypes.join(', ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <Button
          variant="secondary"
          onClick={() => setShowFilters(!showFilters)}
          className="mb-4"
        >
          <Filter className="h-4 w-4 mr-2" />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </Button>

        {showFilters && (
          <div className="bg-white rounded-lg shadow-md p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Filter by Region"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
            >
              <option value="all">All Regions</option>
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </Select>

            <Select
              label="Filter by Aid Type"
              value={aidTypeFilter}
              onChange={(e) => setAidTypeFilter(e.target.value)}
            >
              <option value="all">All Aid Types</option>
              {aidTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </Select>

            <Select
              label="Filter by Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </Select>
          </div>
        )}
      </div>

      {/* Distributions Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-4 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">
            Aid Distributions ({filteredDistributions.length} total)
          </h3>
          {(regionFilter !== 'all' || aidTypeFilter !== 'all' || statusFilter !== 'all') && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setRegionFilter('all');
                setAidTypeFilter('all');
                setStatusFilter('all');
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {columns.map(column => (
                  <th
                    key={column.key}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dataWithFormatted.map((dist, index) => (
                <tr key={dist.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {dist.region}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dist.district}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dist.aidType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dist.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dist.beneficiaries.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dist.deliveryDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {dist.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDistributions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No distributions found matching the current filters.
          </div>
        )}
      </div>
    </div>
  );
}