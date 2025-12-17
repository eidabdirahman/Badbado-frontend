'use client';

import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import Select from '../../components/Select';
import FormInput from '../../components/FormInput';
import Textarea from '../../components/Textarea';
import { AlertTriangle } from 'lucide-react';

// Mock verified needs data (would come from admin-verified reports)
const mockVerifiedNeeds = [
  {
    id: 1,
    location: 'Mogadishu',
    needType: 'Food Aid',
    priority: 'Critical',
    quantity: '500kg',
    status: 'Available',
    description: 'Emergency food supplies needed for displaced families'
  },
  {
    id: 2,
    location: 'Hargeisa',
    needType: 'Medical Supplies',
    priority: 'High',
    quantity: '200 units',
    status: 'Available',
    description: 'Medical kits for rural clinics'
  },
  {
    id: 3,
    location: 'Kismayo',
    needType: 'Water Purification',
    priority: 'Medium',
    quantity: '1000 tablets',
    status: 'Requested', // Already requested by another NGO
    description: 'Water purification tablets for affected communities'
  },
];

const columns = [
  { key: 'location' as const, header: 'Location' },
  { key: 'needType' as const, header: 'Need Type' },
  { key: 'priority' as const, header: 'Priority' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'status' as const, header: 'Status' },
  { key: 'actions' as const, header: 'Actions' },
];

export default function NgoAidRequestsPage() {
  const [verifiedNeeds, setVerifiedNeeds] = useState(mockVerifiedNeeds);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [selectedNeed, setSelectedNeed] = useState<typeof mockVerifiedNeeds[0] | null>(null);
  const [requestForm, setRequestForm] = useState({
    quantity: '',
    justification: '',
    deliveryTimeline: '',
  });
  const [doubleAidWarning, setDoubleAidWarning] = useState<string | null>(null);

  const handleRequestAid = (need: typeof mockVerifiedNeeds[0]) => {
    // Check for double-aid prevention (backend logic)
    if (need.status === 'Requested') {
      setDoubleAidWarning('This aid need has already been requested by another NGO. Multiple requests for the same need are not allowed.');
      return;
    }

    setSelectedNeed(need);
    setShowRequestForm(true);
    setRequestForm({
      quantity: need.quantity,
      justification: '',
      deliveryTimeline: '',
    });
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulate backend check for double-aid
    if (selectedNeed?.status === 'Requested') {
      setDoubleAidWarning('Request blocked: This aid need is already assigned to another NGO.');
      return;
    }

    // Submit request
    console.log('Aid request submitted:', { need: selectedNeed, request: requestForm });

    // Update status
    setVerifiedNeeds(needs =>
      needs.map(need =>
        need.id === selectedNeed?.id
          ? { ...need, status: 'Requested' }
          : need
      )
    );

    setShowRequestForm(false);
    setSelectedNeed(null);
    alert('Aid request submitted successfully!');
  };

  const renderActions = (need: typeof mockVerifiedNeeds[0]) => {
    if (need.status === 'Requested') {
      return (
        <span className="text-sm text-gray-500 flex items-center">
          <AlertTriangle className="h-4 w-4 mr-1" />
          Already Requested
        </span>
      );
    }

    return (
      <Button
        variant="primary"
        size="sm"
        onClick={() => handleRequestAid(need)}
      >
        Request Aid
      </Button>
    );
  };

  const dataWithActions = verifiedNeeds.map(need => ({
    ...need,
    actions: renderActions(need),
  }));

  return (
    <div>
      <PageHeader
        title="Aid Requests"
        description="Request verified aid needs for delivery"
      />

      {doubleAidWarning && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
            <div>
              <h3 className="text-sm font-medium text-red-800">Double-Aid Prevention Warning</h3>
              <p className="text-sm text-red-700 mt-1">{doubleAidWarning}</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Available Verified Needs</h3>
          <p className="text-sm text-gray-600">These needs have been verified by administrators and are available for NGO requests.</p>
        </div>

        <Table data={dataWithActions} columns={columns} />
      </div>

      {showRequestForm && selectedNeed && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Request Aid</h3>

              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900">{selectedNeed.location}</h4>
                <p className="text-sm text-gray-600">{selectedNeed.needType} - {selectedNeed.quantity}</p>
                <p className="text-sm text-gray-600">{selectedNeed.description}</p>
              </div>

              <form onSubmit={handleSubmitRequest} className="space-y-4">
                <FormInput
                  label="Requested Quantity"
                  type="text"
                  value={requestForm.quantity}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, quantity: e.target.value }))}
                  placeholder="Enter quantity needed"
                  required
                />

                <Textarea
                  label="Justification"
                  value={requestForm.justification}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, justification: e.target.value }))}
                  placeholder="Explain why your NGO is best suited to deliver this aid"
                  required
                />

                <Select
                  label="Delivery Timeline"
                  value={requestForm.deliveryTimeline}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, deliveryTimeline: e.target.value }))}
                  required
                >
                  <option value="">Select timeline...</option>
                  <option value="Immediate">Immediate (within 24 hours)</option>
                  <option value="1-3 days">1-3 days</option>
                  <option value="1 week">Within 1 week</option>
                  <option value="2 weeks">Within 2 weeks</option>
                </Select>

                <div className="flex justify-end space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setShowRequestForm(false);
                      setSelectedNeed(null);
                      setDoubleAidWarning(null);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Submit Request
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