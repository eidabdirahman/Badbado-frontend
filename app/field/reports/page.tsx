'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import FormInput from '../../components/FormInput';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import Button from '../../components/Button';
import { apiService } from '../../lib/api';
import { Loader2, Upload, X, MapPin, Camera, FileText, Edit, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

interface FieldReport {
  id: number;
  region: string;
  district?: string;
  village?: string;
  latitude?: number;
  longitude?: number;
  needs?: string;
  households?: number;
  comment?: string;
  aidStatus: string;
  images: string[];
  documents: string[];
  status: string;
  createdAt: string;
  adminComment?: string;
}

export default function FieldReportsPage() {
  const { isAuthenticated, role } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'create' | 'view'>('create');
  const [reports, setReports] = useState<FieldReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [editingReport, setEditingReport] = useState<FieldReport | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    region: '',
    district: '',
    village: '',
    latitude: '',
    longitude: '',
    needs: '',
    households: '',
    comment: '',
    aidStatus: 'NEEDS_HELP',
  });

  // File states
  const [images, setImages] = useState<File[]>([]);
  const [documents, setDocuments] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (role !== 'field_officer') {
      router.push('/unauthorized');
      return;
    }

    loadReports();
  }, [isAuthenticated, role, router]);

  const loadReports = async () => {
    try {
      setLoading(true);
      const response = await apiService.getMyFieldReports();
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

  const handleEditReport = (report: FieldReport) => {
    if (!canEditReport(report.status)) return;

    setEditingReport(report);
    setFormData({
      region: report.region,
      district: report.district || '',
      village: report.village || '',
      latitude: report.latitude?.toString() || '',
      longitude: report.longitude?.toString() || '',
      needs: report.needs || '',
      households: report.households?.toString() || '',
      comment: report.comment || '',
      aidStatus: report.aidStatus || 'NEEDS_HELP',
    });
    setActiveTab('create');
  };

  const handleUpdateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReport) return;

    setSubmitting(true);
    setError('');

    const loadingToast = toast.loading('Updating report...');

    try {
      const updateData = new FormData();

      // Add form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value) updateData.append(key, value);
      });

      // Add images
      images.forEach((image, index) => {
        updateData.append('images', image);
      });

      // Add documents
      documents.forEach((doc, index) => {
        updateData.append('documents', doc);
      });

      const response = await apiService.updateFieldReport(editingReport.id, updateData);

      if (response.success) {
        resetForm();
        loadReports();
        toast.dismiss(loadingToast);
        toast.success('Report updated successfully!');
      } else {
        toast.dismiss(loadingToast);
        setError(response.message || 'Failed to update report');
      }
    } catch (err: any) {
      toast.dismiss(loadingToast);
      setError(err.response?.data?.message || 'Failed to update report');
    } finally {
      setSubmitting(false);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validImages = files.filter(file => file.type.startsWith('image/'));

    if (validImages.length !== files.length) {
      alert('Only image files are allowed');
    }

    setImages(prev => [...prev, ...validImages]);

    // Create previews
    validImages.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreviews(prev => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDocumentSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validDocs = files.filter(file =>
      file.type === 'application/pdf' ||
      file.type === 'application/msword' ||
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );

    if (validDocs.length !== files.length) {
      alert('Only PDF and DOCX files are allowed');
    }

    setDocuments(prev => [...prev, ...validDocs]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const removeDocument = (index: number) => {
    setDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser. Please enter coordinates manually.');
      return;
    }

    // Note: In a real app, you'd use state for button loading, but for simplicity:
    alert('Attempting to get your location...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData(prev => ({
          ...prev,
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6),
        }));

        alert('Location captured successfully!');
      },
      (error) => {
        console.error('Geolocation error:', error);

        let errorMessage = 'Unable to get current location. ';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage += 'Location access denied. Please enable location permissions in your browser and try again.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage += 'Location information is unavailable. Please check your GPS and try again.';
            break;
          case error.TIMEOUT:
            errorMessage += 'Location request timed out. Please try again or enter coordinates manually.';
            break;
          default:
            errorMessage += 'An unknown error occurred. Please enter coordinates manually.';
            break;
        }

        alert(errorMessage);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000, // 10 seconds
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingReport) {
      await handleUpdateReport(e);
      return;
    }

    setSubmitting(true);
    setError('');

    const loadingToast = toast.loading('Submitting report...');

    try {
      const submitData = new FormData();

      // Add form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value) submitData.append(key, value);
      });

      // Add images
      images.forEach((image, index) => {
        submitData.append('images', image);
      });

      // Add documents
      documents.forEach((doc, index) => {
        submitData.append('documents', doc);
      });

      const response = await apiService.createFieldReport(submitData);

      if (response.success) {
        // Reset form
        resetForm();

        // Reload reports
        loadReports();
        toast.dismiss(loadingToast);
        toast.success('Report submitted successfully!');
      } else {
        toast.dismiss(loadingToast);
        setError(response.message || 'Failed to submit report');
      }
    } catch (err: any) {
      toast.dismiss(loadingToast);
      setError(err.response?.data?.message || 'Failed to submit report');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      region: '',
      district: '',
      village: '',
      latitude: '',
      longitude: '',
      needs: '',
      households: '',
      comment: '',
      aidStatus: 'NEEDS_HELP',
    });
    setImages([]);
    setDocuments([]);
    setImagePreviews([]);
    setEditingReport(null);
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

  const canEditReport = (status: string) => {
    return status === 'pending' || status === 'recheck';
  };

  if (!isAuthenticated || role !== 'field_officer') {
    return null;
  }

  return (
    <div>
      <PageHeader
        title="Field Reports"
        description="Collect needs data and manage your field reports"
      />

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'create'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Create Report
            </button>
            <button
              onClick={() => setActiveTab('view')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'view'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              My Reports
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'create' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingReport ? 'Edit Report' : 'Create New Report'}
                </h2>
                {editingReport && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      resetForm();
                      setActiveTab('view');
                    }}
                  >
                    Cancel Edit
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Region"
                  type="text"
                  value={formData.region}
                  onChange={(e) => setFormData(prev => ({ ...prev, region: e.target.value }))}
                  placeholder="Enter region"
                  required
                />
                <FormInput
                  label="District"
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData(prev => ({ ...prev, district: e.target.value }))}
                  placeholder="Enter district"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Village"
                  type="text"
                  value={formData.village}
                  onChange={(e) => setFormData(prev => ({ ...prev, village: e.target.value }))}
                  placeholder="Enter village"
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <div className="mb-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={getCurrentLocation}
                    >
                      <MapPin className="h-4 w-4 mr-2" />
                      Get Current Location
                    </Button>
                    <p className="text-xs text-gray-500 mt-1">
                      Requires location permissions and HTTPS connection
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <FormInput
                      type="number"
                      step="any"
                      value={formData.latitude}
                      onChange={(e) => setFormData(prev => ({ ...prev, latitude: e.target.value }))}
                      placeholder="Latitude (e.g., 9.5)"
                    />
                    <FormInput
                      type="number"
                      step="any"
                      value={formData.longitude}
                      onChange={(e) => setFormData(prev => ({ ...prev, longitude: e.target.value }))}
                      placeholder="Longitude (e.g., 45.5)"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Textarea
                  label="Needs Assessment"
                  value={formData.needs}
                  onChange={(e) => setFormData(prev => ({ ...prev, needs: e.target.value }))}
                  placeholder="Describe the needs identified"
                />
                <FormInput
                  label="Number of Households"
                  type="number"
                  value={formData.households}
                  onChange={(e) => setFormData(prev => ({ ...prev, households: e.target.value }))}
                  placeholder="Enter number of households"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Aid Status"
                  value={formData.aidStatus}
                  onChange={(e) => setFormData(prev => ({ ...prev, aidStatus: e.target.value }))}
                  options={[
                    { value: 'NEEDS_HELP', label: 'Needs Help (Red)' },
                    { value: 'PARTIALLY_AIDED', label: 'Partially Aided (Orange)' },
                    { value: 'FULLY_AIDED', label: 'Fully Aided (Green)' },
                  ]}
                  required
                />
              </div>

              <Textarea
                label="Additional Comments"
                value={formData.comment}
                onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                placeholder="Any additional observations or comments"
              />

              {/* File Uploads */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Images (Photos)
                  </label>
                  <input
                    ref={imageInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => imageInputRef.current?.click()}
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Upload Images
                  </Button>

                  {imagePreviews.length > 0 && (
                    <div className="mt-4 grid grid-cols-4 gap-4">
                      {imagePreviews.map((preview, index) => (
                        <div key={index} className="relative">
                          <img
                            src={preview}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Documents (PDF, DOCX)
                  </label>
                  <input
                    ref={documentInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.docx,.doc"
                    onChange={handleDocumentSelect}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => documentInputRef.current?.click()}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Upload Documents
                  </Button>

                  {documents.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {documents.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                          <span className="text-sm text-gray-700">{doc.name}</span>
                          <button
                            type="button"
                            onClick={() => removeDocument(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setFormData({
                      region: '',
                      district: '',
                      village: '',
                      latitude: '',
                      longitude: '',
                      needs: '',
                      households: '',
                      comment: '',
                      aidStatus: 'NEEDS_HELP',
                    });
                    setImages([]);
                    setDocuments([]);
                    setImagePreviews([]);
                  }}
                >
                  Clear
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Submit Report
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}

          {activeTab === 'view' && (
            <div className="space-y-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin" />
                </div>
              ) : reports.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No reports submitted yet.</p>
              ) : (
                reports.map((r) => (
                  <div key={r.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {r.region}{r.district ? `, ${r.district}` : ''}{r.village ? `, ${r.village}` : ''}
                        </h3>
                        <p className="text-sm text-gray-600">{new Date(r.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(r.status)}`}>
                        {r.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>Needs: {r.needs || 'Not specified'}</div>
                      <div>Households: {r.households || 'Not specified'}</div>
                      <div>Latitude: {r.latitude || 'Not specified'}</div>
                      <div>Longitude: {r.longitude || 'Not specified'}</div>
                    </div>
                    {r.comment && (
                      <div className="mb-4 p-2 bg-gray-50 rounded text-sm">
                        <strong>Your Comments:</strong> {r.comment}
                      </div>
                    )}
                    {r.adminComment && (
                      <div className="mb-4 p-2 bg-blue-50 rounded text-sm">
                        <strong>Admin Comment:</strong> {r.adminComment}
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <div className="flex gap-4">
                        {r.images.length > 0 && (
                          <div>
                            <strong className="text-sm">Images:</strong> {r.images.length}
                          </div>
                        )}
                        {r.documents.length > 0 && (
                          <div>
                            <strong className="text-sm">Documents:</strong> {r.documents.length}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {canEditReport(r.status) && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleEditReport(r)}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        )}
                        <Button variant="secondary" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}