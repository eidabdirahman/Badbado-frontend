'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import Button from '../../components/Button';
import Textarea from '../../components/Textarea';
import MapComponent from '../../components/MapComponent';
import { apiService } from '../../lib/api';
import { Loader2, Eye, Check, X, RotateCcw, Search } from 'lucide-react';
import toast from 'react-hot-toast';

interface FieldReport {
  id: number;
  region: string;
  district: string | null;
  village: string | null;
  latitude: number | null;
  longitude: number | null;
  needs: string | null;
  households: number | null;
  comment: string | null;
  adminComment: string | null;
  images: string[];
  documents: string[];
  status: string;
  createdAt: string;
  reporter: {
    id: number;
    name: string;
    email: string;
  };
}

export default function AdminReportsPage() {
  const { isAuthenticated, role } = useAuth();
  const router = useRouter();
  const [reports, setReports] = useState<FieldReport[]>([]);
  const [filteredReports, setFilteredReports] = useState<FieldReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [selectedReport, setSelectedReport] = useState<FieldReport | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [processingAction, setProcessingAction] = useState<string | null>(null);
  const [mapRefreshTrigger, setMapRefreshTrigger] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (role !== 'admin') {
      router.push('/unauthorized');
      return;
    }

    loadReports();
  }, [isAuthenticated, role, router]);

  useEffect(() => {
    filterReports();
  }, [reports, searchTerm, statusFilter]);

  const loadReports = async () => {
    try {
      setLoading(true);
      const response = await apiService.getFieldReports();
      if (response.success && response.data) {
        setReports(response.data);
      } else {
        setError(response.message || 'Failed to load reports');
      }
    } catch (err) {
      setError('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const filterReports = () => {
    let filtered = reports;

    if (searchTerm) {
      filtered = filtered.filter(report =>
        report.reporter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.needs?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(report => report.status === statusFilter);
    }

    setFilteredReports(filtered);
  };

  const handleReportAction = async (action: 'verified' | 'rejected' | 'recheck', adminComment?: string) => {
    if (!selectedReport) return;

    setProcessingAction(`${action}-${selectedReport.id}`);
    try {
      await apiService.updateFieldReportStatus(selectedReport.id, action, adminComment);
      setShowReportModal(false);
      setSelectedReport(null);
      loadReports(); // Refresh the data
      setMapRefreshTrigger(prev => prev + 1); // Trigger map refresh
      toast.success(`Report ${action} successfully`);
    } catch (error: any) {
      console.error('Error updating report status:', error);
      toast.error(error.response?.data?.message || 'Failed to update report status');
    } finally {
      setProcessingAction(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'verified': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'recheck': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isAuthenticated || role !== 'admin') {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Reports</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Field Reports Management"
        description="Review and manage all field officer reports"
      />

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by officer, region, or needs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status Filter</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
              <option value="recheck">Recheck</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button onClick={loadReports} variant="secondary">
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Field Reports ({filteredReports.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Field Officer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Needs</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{report.reporter.name}</div>
                      <div className="text-sm text-gray-500">{report.reporter.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {report.region}{report.district ? `, ${report.district}` : ''}{report.village ? `, ${report.village}` : ''}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {report.needs || 'Not specified'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSelectedReport(report);
                        setShowReportModal(true);
                      }}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReports.length === 0 && (
          <div className="px-6 py-8 text-center">
            <p className="text-gray-500">No reports found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Map Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Field Reports Map</h2>
        <MapComponent height="500px" userRole="admin" refreshTrigger={mapRefreshTrigger} />
        <p className="text-sm text-gray-600 mt-4 text-center">
          Interactive map showing all field reports with real-time status updates
        </p>
      </div>

      {/* Report Details Modal */}
      {showReportModal && selectedReport && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Field Report Details</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Field Officer Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Name:</strong> {selectedReport.reporter.name}</p>
                    <p><strong>Email:</strong> {selectedReport.reporter.email}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Location Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Region:</strong> {selectedReport.region}</p>
                    <p><strong>District:</strong> {selectedReport.district || 'Not specified'}</p>
                    <p><strong>Village:</strong> {selectedReport.village || 'Not specified'}</p>
                    {selectedReport.latitude && selectedReport.longitude && (
                      <p><strong>Coordinates:</strong> {selectedReport.latitude}, {selectedReport.longitude}</p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Report Details</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Needs:</strong> {selectedReport.needs || 'Not specified'}</p>
                    <p><strong>Households:</strong> {selectedReport.households || 'Not specified'}</p>
                    <p><strong>Submitted:</strong> {new Date(selectedReport.createdAt).toLocaleString()}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Status</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedReport.status)}`}>
                    {selectedReport.status}
                  </span>
                </div>
              </div>

              {selectedReport.comment && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Field Officer Comments</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{selectedReport.comment}</p>
                </div>
              )}

              {selectedReport.adminComment && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Previous Admin Comment</h4>
                  <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded">{selectedReport.adminComment}</p>
                </div>
              )}

              {selectedReport.images.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Images</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {selectedReport.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Report image ${index + 1}`}
                        className="w-full h-24 object-cover rounded border"
                      />
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.documents.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Documents</h4>
                  <div className="space-y-2">
                    {selectedReport.documents.map((doc, index) => (
                      <a
                        key={index}
                        href={doc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-sm underline"
                      >
                        Document {index + 1}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.status !== 'verified' && selectedReport.status !== 'rejected' && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Admin Comment (Optional)</h4>
                  <Textarea
                    placeholder="Add a comment for the field officer..."
                    value={selectedReport.adminComment || ''}
                    onChange={(e) => setSelectedReport({...selectedReport, adminComment: e.target.value})}
                  />
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShowReportModal(false);
                    setSelectedReport(null);
                  }}
                >
                  Close
                </Button>
                {selectedReport.status !== 'verified' && selectedReport.status !== 'rejected' && (
                  <>
                    <Button
                      variant="secondary"
                      className="bg-orange-600 text-white hover:bg-orange-700"
                      onClick={() => handleReportAction('recheck', selectedReport.adminComment || undefined)}
                      disabled={processingAction === `recheck-${selectedReport.id}`}
                    >
                      <RotateCcw className="h-4 w-4 mr-1" />
                      {processingAction === `recheck-${selectedReport.id}` ? 'Processing...' : 'Request Re-check'}
                    </Button>
                    <Button
                      variant="secondary"
                      className="bg-red-600 text-white hover:bg-red-700"
                      onClick={() => handleReportAction('rejected', selectedReport.adminComment || undefined)}
                      disabled={processingAction === `rejected-${selectedReport.id}`}
                    >
                      <X className="h-4 w-4 mr-1" />
                      {processingAction === `rejected-${selectedReport.id}` ? 'Processing...' : 'Reject'}
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() => handleReportAction('verified', selectedReport.adminComment || undefined)}
                      disabled={processingAction === `verified-${selectedReport.id}`}
                    >
                      <Check className="h-4 w-4 mr-1" />
                      {processingAction === `verified-${selectedReport.id}` ? 'Processing...' : 'Approve'}
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}