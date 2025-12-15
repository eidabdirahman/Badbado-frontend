'use client';

import { useState } from 'react';
import FAQAccordion from '../../components/FAQAccordion';
import SectionHeader from '../../components/SectionHeader';
import Input from '../../components/Input';
import { faqs } from '../../lib/data';
import { Search, MessageCircle } from 'lucide-react';

export default function QAPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFaqs, setFilteredFaqs] = useState(faqs);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term.trim() === '') {
      setFilteredFaqs(faqs);
    } else {
      const filtered = faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(term.toLowerCase()) ||
          faq.answer.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredFaqs(filtered);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our aid programs and services"
        />

        {/* Search Input */}
        <div className="mb-12">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* FAQ Accordion */}
        {filteredFaqs.length > 0 ? (
          <FAQAccordion faqs={filteredFaqs} />
        ) : (
          <div className="text-center py-12">
            <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">
              Try adjusting your search terms or browse all questions below.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilteredFaqs(faqs);
              }}
              className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
              Show all FAQs
            </button>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-16 bg-blue-50 rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Can't find the answer you're looking for? Our team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Contact Support
            </a>
            <a
              href="/register"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200"
            >
              Apply for Aid
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href="/programs"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 text-center"
          >
            <h4 className="font-semibold text-gray-900 mb-2">Our Programs</h4>
            <p className="text-sm text-gray-600">Learn about our aid initiatives</p>
          </a>
          <a
            href="/knowledge"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 text-center"
          >
            <h4 className="font-semibold text-gray-900 mb-2">Knowledge Base</h4>
            <p className="text-sm text-gray-600">Access helpful resources</p>
          </a>
          <a
            href="/about"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 text-center"
          >
            <h4 className="font-semibold text-gray-900 mb-2">About Us</h4>
            <p className="text-sm text-gray-600">Learn about our mission</p>
          </a>
        </div>
      </div>
    </div>
  );
}