export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Last updated: January 15, 2024
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              By accessing and using the Badbado Aid Management System, you accept and agree to be
              bound by the terms and provision of this agreement. If you do not agree to abide by
              the above, please do not use this service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Use License</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Permission is granted to temporarily use the Badbado system for personal,
              non-commercial transitory viewing only. This is the grant of a license, not a transfer
              of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
              <li>modify or copy the materials</li>
              <li>use the materials for any commercial purpose or for any public display</li>
              <li>attempt to decompile or reverse engineer any software contained on the system</li>
              <li>remove any copyright or other proprietary notations from the materials</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">User Responsibilities</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Users are responsible for maintaining the confidentiality of their account credentials
              and for all activities that occur under their account. Users must immediately notify
              us of any unauthorized use of their account or any other breach of security.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Accuracy</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Users are responsible for ensuring the accuracy and completeness of all data entered
              into the system. Badbado is not responsible for any consequences arising from
              inaccurate or incomplete data submission.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Service Availability</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              While we strive to provide continuous service, we do not guarantee that the service
              will be uninterrupted or error-free. We reserve the right to modify or discontinue
              the service at any time without notice.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              In no event shall Badbado or its suppliers be liable for any damages (including,
              without limitation, damages for loss of data or profit, or due to business interruption)
              arising out of the use or inability to use the system.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              If you have any questions about these Terms of Service, please contact us at
              legal@badbado.org.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}