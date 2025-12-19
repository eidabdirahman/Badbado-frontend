'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { Table } from '../../components/Table';
import MapComponent from '../../components/MapComponent';
import BarChartComponent from '../../components/BarChartComponent';
import Button from '../../components/Button';
import Select from '../../components/Select';
import FormInput from '../../components/FormInput';
import Textarea from '../../components/Textarea';
import { Heart, DollarSign, Truck, TrendingUp, X, Loader2 } from 'lucide-react';
import { ngoAidData, monthlyAidData } from '../../lib/mockData';
import { apiService } from '../../lib/api';
import toast from 'react-hot-toast';

interface NgoDashboardStats {
  totalRequests: number;
  approvedRequests: number;
  pendingRequests: number;
}

interface RecentAidRequest {
  id: number;
  aidType: string;
  region: string;
  district?: string;
  village?: string;
  quantity: number;
  status: string;
  createdAt: string;
}

const columns = [
  { key: 'aidType' as const, header: 'Aid Type' },
  { key: 'area' as const, header: 'Area' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'status' as const, header: 'Status' },
  { key: 'date' as const, header: 'Date' },
];

interface MapArea {
  region: string;
  district: string | null;
  village: string | null;
  lat: number;
  lng: number;
  aidStatus: string;
  comment: string;
  lastUpdated: string;
  reporterName?: string;
}

export default function NgoDashboard() {
  const { isAuthenticated, user, role } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<NgoDashboardStats | null>(null);
  const [recentRequests, setRecentRequests] = useState<RecentAidRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAidModal, setShowAidModal] = useState(false);
  const [selectedArea, setSelectedArea] = useState<MapArea | null>(null);
  const [aidForm, setAidForm] = useState({
    aidType: '',
    quantity: '',
    reason: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    loadDashboardData();
  }, [isAuthenticated, router]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const requestsResponse = await apiService.getMyAidRequests();
      if (requestsResponse.success && requestsResponse.data) {
        const requests = requestsResponse.data;
        const totalRequests = requests.length;
        const approvedRequests = requests.filter(r => r.status === 'AID_IN_PROGRESS').length;
        const pendingRequests = requests.filter(r => r.status === 'PENDING_RESPONSE').length;

        setStats({
          totalRequests,
          approvedRequests,
          pendingRequests
        });

        // Get recent requests (latest 5)
        setRecentRequests(requests.slice(0, 5));
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAidIntentionSubmit = (area: MapArea) => {
    setSelectedArea(area);
    setShowAidModal(true);
  };

  const handleSubmitAidIntention = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedArea) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('region', selectedArea.region);
      if (selectedArea.district) formData.append('district', selectedArea.district);
      if (selectedArea.village) formData.append('village', selectedArea.village);
      formData.append('latitude', selectedArea.lat.toString());
      formData.append('longitude', selectedArea.lng.toString());
      formData.append('aidType', aidForm.aidType);
      formData.append('quantity', aidForm.quantity);
      formData.append('reason', aidForm.reason);

      await apiService.createAidRequestWithFiles(formData);

      toast.success('Aid intention submitted successfully!');
      setShowAidModal(false);
      setSelectedArea(null);
      setAidForm({ aidType: '', quantity: '', reason: '' });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit aid intention');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const statsCards = stats ? [
    { title: 'Aid Requests Submitted', value: stats.totalRequests.toString(), icon: Heart },
    { title: 'Approved Requests', value: stats.approvedRequests.toString(), icon: Truck },
    { title: 'Pending Requests', value: stats.pendingRequests.toString(), icon: TrendingUp },
  ] : [];

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name || 'NGO'}`}
        description="Monitor your aid contributions and program impact"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* NGO Aid Distribution Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <BarChartComponent
            data={monthlyAidData}
            height="350px"
            title="NGO Aid Distribution"
            subtitle="Monthly aid funded by this NGO across regions"
            showLegend={true}
          />
        </div>

        {/* Regions Covered Map */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Aid Status Map</h2>
          <MapComponent height="350px" userRole={role || undefined} onAidIntentionSubmit={handleAidIntentionSubmit} />
          <p className="text-sm text-gray-600 mt-4 text-center">
            Click on areas needing help to submit aid intentions
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">My Recent Aid Requests</h2>
        {recentRequests.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No aid requests submitted yet</p>
        ) : (
          <Table
            data={recentRequests.map(request => ({
              ...request,
              aidType: request.aidType,
              area: `${request.region}${request.district ? `, ${request.district}` : ''}${request.village ? `, ${request.village}` : ''}`,
              quantity: request.quantity,
              status: (
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  request.status === 'AID_IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                  request.status === 'PENDING_RESPONSE' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {request.status.replace('_', ' ')}
                </span>
              ),
              createdAt: new Date(request.createdAt).toLocaleDateString()
            }))}
            columns={[
              { key: 'aidType' as const, header: 'Aid Type' },
              { key: 'area' as const, header: 'Area' },
              { key: 'quantity' as const, header: 'Quantity' },
              { key: 'status' as const, header: 'Status' },
              { key: 'createdAt' as const, header: 'Submitted' },
            ]}
          />
        )}
      </div>

      {showAidModal && selectedArea && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Submit Aid Intention</h3>
                <button
                  onClick={() => setShowAidModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="mb-4 p-3 bg-gray-50 rounded">
                <p className="text-sm text-gray-700">
                  <strong>Area:</strong> {selectedArea.region}{selectedArea.district ? `, ${selectedArea.district}` : ''}{selectedArea.village ? `, ${selectedArea.village}` : ''}
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Current Status:</strong> {selectedArea.aidStatus.replace('_', ' ')}
                </p>
                {selectedArea.comment && (
                  <p className="text-sm text-gray-700">
                    <strong>Comment:</strong> {selectedArea.comment}
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmitAidIntention} className="space-y-4">
                <Select
                  label="Aid Type"
                  value={aidForm.aidType}
                  onChange={(e) => setAidForm(prev => ({ ...prev, aidType: e.target.value }))}
                  required
                >
                  <option value="">Select aid type...</option>
                  <option value="Water">Water</option>
                  <option value="Food">Food</option>
                  <option value="Medical Supplies">Medical Supplies</option>
                  <option value="Shelter Materials">Shelter Materials</option>
                  <option value="Education">Education</option>
                  <option value="Other">Other</option>
                </Select>

                <FormInput
                  label="Quantity"
                  type="number"
                  value={aidForm.quantity}
                  onChange={(e) => setAidForm(prev => ({ ...prev, quantity: e.target.value }))}
                  placeholder="Enter quantity"
                  required
                />

                <Textarea
                  label="Reason"
                  value={aidForm.reason}
                  onChange={(e) => setAidForm(prev => ({ ...prev, reason: e.target.value }))}
                  placeholder="Explain your aid plan"
                  required
                />

                <div className="flex justify-end space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setShowAidModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Submit Intention'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}