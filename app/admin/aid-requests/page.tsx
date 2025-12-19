'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import { Check, X, Eye, MapPin } from 'lucide-react';
import apiService from '../../lib/api';

interface AidRequest {
  id: number;
  region: string;
  district: string | null;
  village: string | null;
  latitude: number | null;
  longitude: number | null;
  aidType: string;
  quantity: number;
  expectedDeliveryDate: string | null;
  reason: string | null;
  images: string[];
  documents: string[];
  status: 'PENDING_RESPONSE' | 'AID_IN_PROGRESS' | 'REJECTED';
  rejectionReason: string | null;
  createdAt: string;
  requester: {
    id: number;
    name: string;
    email: string;
  };
}

const columns = [
  { key: 'requester' as const, header: 'NGO' },
  { key: 'location' as const, header: 'Location' },
  { key: 'aidType' as const, header: 'Aid Type' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'createdAt' as const, header: 'Submitted' },
  { key: 'status' as const, header: 'Status' },
  { key: 'actions' as const, header: 'Actions' },
];

export default function AdminAidRequestsPage() {
  const [aidRequests, setAidRequests] = useState<AidRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<AidRequest | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [processing, setProcessing] = useState<number | null>(null);

  useEffect(() => {
    fetchAidRequests();
  }, []);

  const fetchAidRequests = async () => {
    try {
      const response = await apiService.getAidRequests();
      setAidRequests(response.data || []);
    } catch (error) {
      console.error('Failed to fetch aid requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    setProcessing(id);
    try {
      await apiService.updateAidRequestStatus(id, 'AID_IN_PROGRESS');
      alert('Request approved successfully!');
      fetchAidRequests();
    } catch (error: any) {
      console.error('Failed to approve request:', error);
      alert(error.response?.data?.message || 'Failed to approve request');
    } finally {
      setProcessing(null);
    }
  };

  const handleReject = async () => {
    if (!selectedRequest) return;
    setProcessing(selectedRequest.id);
    try {
      await apiService.updateAidRequestStatus(selectedRequest.id, 'REJECTED', rejectionReason);
      alert('Request rejected successfully!');
      setShowRejectModal(false);
      setRejectionReason('');
      setSelectedRequest(null);
      fetchAidRequests();
    } catch (error: any) {
      console.error('Failed to reject request:', error);
      alert(error.response?.data?.message || 'Failed to reject request');
    } finally {
      setProcessing(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      PENDING_RESPONSE: 'bg-yellow-100 text-yellow-800',
      AID_IN_PROGRESS: 'bg-blue-100 text-blue-800',
      REJECTED: 'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800'}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  const renderActions = (request: AidRequest) => {
    if (request.status !== 'PENDING_RESPONSE') return null;
    return (
      <div className="flex gap-2">
        <Button
          variant="primary"
          size="sm"
          onClick={() => handleApprove(request.id)}
          disabled={processing === request.id}
        >
          <Check className="h-4 w-4" />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="bg-red-600 text-white hover:bg-red-700"
          onClick={() => {
            setSelectedRequest(request);
            setShowRejectModal(true);
          }}
          disabled={processing === request.id}
        >
          <X className="h-4 w-4" />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setSelectedRequest(request);
            setShowDetails(true);
          }}
        >
          <Eye className="h-4 w-4" />
        </Button>
      </div>
    );
  };

  const dataWithFormatted = aidRequests.map(request => ({
    ...request,
    requester: request.requester.name,
    location: `${request.region}${request.district ? `, ${request.district}` : ''}${request.village ? `, ${request.village}` : ''}`,
    createdAt: new Date(request.createdAt).toLocaleDateString(),
    status: getStatusBadge(request.status),
    actions: renderActions(request),
  }));

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <PageHeader
        title="NGO Aid Requests"
        description="Review and approve location-based NGO aid requests"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={dataWithFormatted} columns={columns} />
      </div>

      {/* Details Modal */}
      {showDetails && selectedRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Aid Request Details</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Location Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Region:</strong> {selectedRequest.region}</p>
                    <p><strong>District:</strong> {selectedRequest.district || 'Not specified'}</p>
                    <p><strong>Village:</strong> {selectedRequest.village || 'Not specified'}</p>
                    {selectedRequest.latitude && selectedRequest.longitude && (
                      <p><strong>Coordinates:</strong> {selectedRequest.latitude}, {selectedRequest.longitude}</p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Aid Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Type:</strong> {selectedRequest.aidType}</p>
                    <p><strong>Quantity:</strong> {selectedRequest.quantity}</p>
                    <p><strong>Expected Delivery:</strong> {selectedRequest.expectedDeliveryDate ? new Date(selectedRequest.expectedDeliveryDate).toLocaleDateString() : 'Not specified'}</p>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <h4 className="font-medium text-gray-900 mb-2">Reason / Justification</h4>
                  <p className="text-sm text-gray-700">{selectedRequest.reason || 'Not provided'}</p>
                </div>

                {selectedRequest.images.length > 0 && (
                  <div className="md:col-span-2">
                    <h4 className="font-medium text-gray-900 mb-2">Images</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {selectedRequest.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Request image ${index + 1}`}
                          className="w-full h-24 object-cover rounded"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {selectedRequest.documents.length > 0 && (
                  <div className="md:col-span-2">
                    <h4 className="font-medium text-gray-900 mb-2">Documents</h4>
                    <div className="space-y-2">
                      {selectedRequest.documents.map((doc, index) => (
                        <a
                          key={index}
                          href={doc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Document {index + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end space-x-3 pt-4 mt-6 border-t">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShowDetails(false);
                    setSelectedRequest(null);
                  }}
                >
                  Close
                </Button>
                {selectedRequest.status === 'PENDING_RESPONSE' && (
                  <>
                    <Button
                      variant="primary"
                      onClick={() => {
                        setShowDetails(false);
                        handleApprove(selectedRequest.id);
                      }}
                      disabled={processing === selectedRequest.id}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="secondary"
                      className="bg-red-600 text-white hover:bg-red-700"
                      onClick={() => {
                        setShowDetails(false);
                        setShowRejectModal(true);
                      }}
                    >
                      Reject
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Reject Aid Request</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rejection Reason
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={4}
                  placeholder="Please provide a reason for rejection..."
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShowRejectModal(false);
                    setRejectionReason('');
                    setSelectedRequest(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="secondary"
                  className="bg-red-600 text-white hover:bg-red-700"
                  onClick={handleReject}
                  disabled={processing === selectedRequest.id || !rejectionReason.trim()}
                >
                  {processing === selectedRequest.id ? 'Rejecting...' : 'Reject'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}