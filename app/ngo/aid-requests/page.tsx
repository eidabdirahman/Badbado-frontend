'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import Select from '../../components/Select';
import FormInput from '../../components/FormInput';
import Textarea from '../../components/Textarea';
import api from '../../lib/api';
import { AlertTriangle, Upload } from 'lucide-react';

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
  status: 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';
  rejectionReason: string | null;
  createdAt: string;
}

const aidTypes = [
  'Water',
  'Food',
  'Nutrition',
  'Medical Supplies',
  'Shelter Materials',
  'Sanitation',
  'Education',
  'Other'
];

const columns = [
  { key: 'location' as const, header: 'Location' },
  { key: 'aidType' as const, header: 'Aid Type' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'expectedDeliveryDate' as const, header: 'Expected Delivery' },
  { key: 'status' as const, header: 'Status' },
  { key: 'createdAt' as const, header: 'Submitted' },
];

export default function NgoAidRequestsPage() {
  const [aidRequests, setAidRequests] = useState<AidRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [requestForm, setRequestForm] = useState({
    region: '',
    district: '',
    village: '',
    latitude: '',
    longitude: '',
    aidType: '',
    quantity: '',
    expectedDeliveryDate: '',
    reason: '',
  });
  const [images, setImages] = useState<File[]>([]);
  const [documents, setDocuments] = useState<File[]>([]);

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const fetchMyRequests = async () => {
    try {
      const response = await api.getMyAidRequests();
      setAidRequests(response.data || []);
    } catch (error) {
      console.error('Failed to fetch aid requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const formData = new FormData();

      // Add form fields
      Object.entries(requestForm).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });

      // Add files
      images.forEach((file, index) => {
        formData.append('images', file);
      });
      documents.forEach((file, index) => {
        formData.append('documents', file);
      });

      await api.createAidRequestWithFiles(formData);

      alert('Aid request submitted successfully!');
      setShowRequestForm(false);
      setRequestForm({
        region: '',
        district: '',
        village: '',
        latitude: '',
        longitude: '',
        aidType: '',
        quantity: '',
        expectedDeliveryDate: '',
        reason: '',
      });
      setImages([]);
      setDocuments([]);
      fetchMyRequests();
    } catch (error: any) {
      console.error('Failed to submit request:', error);
      alert(error.response?.data?.message || 'Failed to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'images' | 'documents') => {
    const files = Array.from(e.target.files || []);
    if (type === 'images') {
      setImages(prev => [...prev, ...files]);
    } else {
      setDocuments(prev => [...prev, ...files]);
    }
  };

  const removeFile = (index: number, type: 'images' | 'documents') => {
    if (type === 'images') {
      setImages(prev => prev.filter((_, i) => i !== index));
    } else {
      setDocuments(prev => prev.filter((_, i) => i !== index));
    }
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      PENDING_REVIEW: 'bg-yellow-100 text-yellow-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800'}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  const dataWithFormatted = aidRequests.map(request => ({
    ...request,
    location: `${request.region}${request.district ? `, ${request.district}` : ''}${request.village ? `, ${request.village}` : ''}`,
    expectedDeliveryDate: request.expectedDeliveryDate ? new Date(request.expectedDeliveryDate).toLocaleDateString() : 'Not specified',
    status: getStatusBadge(request.status),
    createdAt: new Date(request.createdAt).toLocaleDateString(),
  }));

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <PageHeader
        title="Aid Requests"
        description="Submit location-based aid requests for admin approval"
      />

      <div className="mb-6">
        <Button onClick={() => setShowRequestForm(true)}>
          Submit New Aid Request
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">My Aid Requests</h3>
          <p className="text-sm text-gray-600">Track the status of your submitted aid requests.</p>
        </div>

        <Table data={dataWithFormatted} columns={columns} />
      </div>

      {showRequestForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Submit Aid Request</h3>

              <form onSubmit={handleSubmitRequest} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    label="Region"
                    type="text"
                    value={requestForm.region}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, region: e.target.value }))}
                    placeholder="e.g., Banadir"
                    required
                  />

                  <FormInput
                    label="District"
                    type="text"
                    value={requestForm.district}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, district: e.target.value }))}
                    placeholder="e.g., Hodan"
                  />

                  <FormInput
                    label="Village"
                    type="text"
                    value={requestForm.village}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, village: e.target.value }))}
                    placeholder="e.g., Wardhiigley"
                  />

                  <Select
                    label="Aid Type"
                    value={requestForm.aidType}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, aidType: e.target.value }))}
                    required
                  >
                    <option value="">Select aid type...</option>
                    {aidTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </Select>

                  <FormInput
                    label="Quantity"
                    type="number"
                    value={requestForm.quantity}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, quantity: e.target.value }))}
                    placeholder="Enter quantity"
                    required
                  />

                  <FormInput
                    label="Expected Delivery Date"
                    type="date"
                    value={requestForm.expectedDeliveryDate}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, expectedDeliveryDate: e.target.value }))}
                  />

                  <FormInput
                    label="Latitude"
                    type="number"
                    step="any"
                    value={requestForm.latitude}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, latitude: e.target.value }))}
                    placeholder="Optional"
                  />

                  <FormInput
                    label="Longitude"
                    type="number"
                    step="any"
                    value={requestForm.longitude}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, longitude: e.target.value }))}
                    placeholder="Optional"
                  />
                </div>

                <Textarea
                  label="Reason / Justification"
                  value={requestForm.reason}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, reason: e.target.value }))}
                  placeholder="Explain the need and why your NGO should deliver this aid"
                  required
                />

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Images (Optional)
                    </label>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'images')}
                      className="hidden"
                      id="images"
                    />
                    <label htmlFor="images" className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Images
                    </label>
                    {images.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {images.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <span className="text-sm">{file.name}</span>
                            <button
                              type="button"
                              onClick={() => removeFile(index, 'images')}
                              className="text-red-600 hover:text-red-800"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Documents (Optional)
                    </label>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, 'documents')}
                      className="hidden"
                      id="documents"
                    />
                    <label htmlFor="documents" className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Documents
                    </label>
                    {documents.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {documents.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <span className="text-sm">{file.name}</span>
                            <button
                              type="button"
                              onClick={() => removeFile(index, 'documents')}
                              className="text-red-600 hover:text-red-800"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setShowRequestForm(false);
                      setRequestForm({
                        region: '',
                        district: '',
                        village: '',
                        latitude: '',
                        longitude: '',
                        aidType: '',
                        quantity: '',
                        expectedDeliveryDate: '',
                        reason: '',
                      });
                      setImages([]);
                      setDocuments([]);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Submit Request'}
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