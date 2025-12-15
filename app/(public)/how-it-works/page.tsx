export default function HowItWorksPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">How It Works</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-blue-600">1</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Registration</h3>
          <p className="text-gray-600">Beneficiaries register through field officers or online portals.</p>
        </div>
        <div className="text-center">
          <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-blue-600">2</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Assessment</h3>
          <p className="text-gray-600">Needs assessment is conducted to determine aid requirements.</p>
        </div>
        <div className="text-center">
          <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-blue-600">3</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Distribution</h3>
          <p className="text-gray-600">Aid is distributed efficiently through our coordinated network.</p>
        </div>
      </div>
    </div>
  );
}