'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import MapComponent from '../../components/MapComponent';
import { Users, Building, FileText, Truck, Loader2, Eye, Check, X, RotateCcw, Heart, Droplets, Shield, Package } from 'lucide-react';
import Button from '../../components/Button';
import Textarea from '../../components/Textarea';
import { apiService } from '../../lib/api';
import { humanitarianSituationData, humanitarianSummaryStats } from '../../lib/data';
import toast from 'react-hot-toast';

interface Summary {
  pendingReports: number;
  pendingAidRequests: number;
  deliveredAid: number;
  doubleAidAlerts: number;
}

interface FieldReport {
  id: number;
  region: string;
  district: string | null;
  village: string | null;
  latitude: number | null;
  longitude: number | null;
  needs: string | null;
  households: number | null;
  status: string;
  createdAt: string;
  comment: string | null;
  images: string[];
  documents: string[];
  reporter: {
    id: number;
    name: string;
    email: string;
  };
}

interface AidRequest {
  id: number;
  region: string;
  aidType: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const { isAuthenticated, role } = useAuth();
  const router = useRouter();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [fieldReports, setFieldReports] = useState<FieldReport[]>([]);
  const [aidRequests, setAidRequests] = useState<AidRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [selectedReport, setSelectedReport] = useState<FieldReport | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [processingAction, setProcessingAction] = useState<string | null>(null);
  const [mapRefreshTrigger, setMapRefreshTrigger] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (role !== 'admin') {
      router.push('/unauthorized');
      return;
    }

    fetchReportData();
  }, [isAuthenticated, role, router]);

  const fetchReportData = async () => {
    try {
      setLoading(true);
      const [summaryRes, fieldRes, aidRes] = await Promise.all([
        apiService.getAdminSummary(),
        apiService.getPendingFieldReports(5),
        apiService.getAidRequests()
      ]);
      if (summaryRes.success) setSummary(summaryRes.data);
      if (fieldRes.success) setFieldReports(fieldRes.data || []);
      if (aidRes.success) setAidRequests(aidRes.data || []);
    } catch (err: any) {
      console.error('Error loading dashboard data:', err);
      setError(err.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleReportAction = async (action: 'verified' | 'rejected' | 'recheck', adminComment?: string) => {
    if (!selectedReport) return;

    setProcessingAction(`${action}-${selectedReport.id}`);
    try {
      await apiService.updateFieldReportStatus(selectedReport.id, action, adminComment);
      setShowReportModal(false);
      setSelectedReport(null);
      fetchReportData(); // Refresh the data
      setMapRefreshTrigger(prev => prev + 1); // Trigger map refresh
      toast.success(`Report ${action} successfully`);
    } catch (error: any) {
      console.error('Error updating report status:', error);
      toast.error(error.response?.data?.message || 'Failed to update report status');
    } finally {
      setProcessingAction(null);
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
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Dashboard</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  const stats = [
    { title: 'Pending Reports', value: summary?.pendingReports || 0, icon: FileText, trend: { value: 0, isPositive: true } },
    { title: 'Pending Aid Requests', value: summary?.pendingAidRequests || 0, icon: Building, trend: { value: 0, isPositive: true } },
    { title: 'Delivered Aid', value: summary?.deliveredAid || 0, icon: Truck, trend: { value: 0, isPositive: true } },
    { title: 'Double Aid Alerts', value: summary?.doubleAidAlerts || 0, icon: Users, trend: { value: 0, isPositive: true } },
  ];

  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="System-wide overview and management"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} />
        ))}
      </div>

      {/* Humanitarian Situation Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {humanitarianSummaryStats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} description={stat.description} />
        ))}
      </div>

      {/* Current Humanitarian Situation Panel */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Current Humanitarian Situation – Somaliland</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Situation Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {humanitarianSituationData.map((situation, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{situation.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{situation.situationType}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      situation.currentStatus === 'NEEDS_HELP' ? 'bg-red-100 text-red-800' :
                      situation.currentStatus === 'PARTIALLY_AIDED' ? 'bg-orange-100 text-orange-800' :
                      situation.currentStatus === 'AID_IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {situation.currentStatus.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      situation.priorityLevel === 'High' ? 'bg-red-100 text-red-800' :
                      situation.priorityLevel === 'Medium' ? 'bg-orange-100 text-orange-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {situation.priorityLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{situation.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-4">Sample data for humanitarian situation awareness and coordination</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Field Reports</h2>
          {fieldReports.length > 0 ? (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Field Officer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Needs</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {fieldReports.map((report: FieldReport) => (
                  <tr key={report.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.reporter.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {report.region}{report.district ? `, ${report.district}` : ''}{report.village ? `, ${report.village}` : ''}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.needs || 'Not specified'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        report.status === 'verified' ? 'bg-green-100 text-green-800' :
                        report.status === 'rejected' ? 'bg-red-100 text-red-800' :
                        report.status === 'recheck' ? 'bg-orange-100 text-orange-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(report.createdAt).toLocaleDateString()}</td>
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
          ) : (
            <p className="text-gray-500">No pending field reports</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Aid Requests</h2>
          {aidRequests.length > 0 ? (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location & Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {aidRequests.slice(0,5).map((request: AidRequest) => (
                  <tr key={request.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.region} - {request.aidType}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        request.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                        request.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {request.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(request.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">No aid requests yet</p>
          )}
        </div>
      </div>

      {/* Aid Status Map */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Aid Status Map - Full Somaliland</h2>
        <MapComponent height="500px" userRole="admin" refreshTrigger={mapRefreshTrigger} />
        <p className="text-sm text-gray-600 mt-4 text-center">
          Real-time aid distribution status across all regions
        </p>
      </div>

      <div className="flex justify-center space-x-4">
        <Link href="/admin/reports" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">View All Reports</Link>
        <Link href="/admin/aid-requests" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">View All Aid Requests</Link>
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
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    selectedReport.status === 'verified' ? 'bg-green-100 text-green-800' :
                    selectedReport.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    selectedReport.status === 'recheck' ? 'bg-orange-100 text-orange-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedReport.status}
                  </span>
                </div>
              </div>

              {selectedReport.comment && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Additional Comments</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{selectedReport.comment}</p>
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
                      onClick={() => handleReportAction('recheck')}
                      disabled={processingAction === `recheck-${selectedReport.id}`}
                    >
                      <RotateCcw className="h-4 w-4 mr-1" />
                      {processingAction === `recheck-${selectedReport.id}` ? 'Processing...' : 'Request Re-check'}
                    </Button>
                    <Button
                      variant="secondary"
                      className="bg-red-600 text-white hover:bg-red-700"
                      onClick={() => handleReportAction('rejected')}
                      disabled={processingAction === `rejected-${selectedReport.id}`}
                    >
                      <X className="h-4 w-4 mr-1" />
                      {processingAction === `rejected-${selectedReport.id}` ? 'Processing...' : 'Reject'}
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() => handleReportAction('verified')}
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