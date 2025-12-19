'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SectionHeader from '../../components/SectionHeader';
import FormInput from '../../components/FormInput';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import Button from '../../components/Button';
import { apiService } from '../../lib/api';
import { MessageCircle, Plus, Eye, Calendar, User, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

interface Question {
  id: number;
  title: string;
  content: string;
  category: string;
  authorName: string;
  createdAt: string;
  answers: Answer[];
  _count: { answers: number };
}

interface Answer {
  id: number;
  content: string;
  authorName: string;
  createdAt: string;
}

const categories = [
  { value: 'AID', label: 'Aid' },
  { value: 'WATER', label: 'Water' },
  { value: 'DROUGHT', label: 'Drought' },
  { value: 'HEALTH', label: 'Health' },
];

export default function QAPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [showAnswerForm, setShowAnswerForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Question form
  const [questionForm, setQuestionForm] = useState({
    title: '',
    content: '',
    category: '',
    authorName: '',
  });

  // Answer form
  const [answerForm, setAnswerForm] = useState({
    content: '',
    authorName: '',
  });

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const response = await apiService.getQuestions();
      if (response.success) {
        setQuestions(response.data || []);
      }
    } catch (error) {
      console.error('Failed to load questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await apiService.createQuestion({
        title: questionForm.title,
        content: questionForm.content,
        category: questionForm.category,
        authorName: questionForm.authorName || 'Anonymous',
      });

      if (response.success) {
        setQuestionForm({ title: '', content: '', category: '', authorName: '' });
        setShowQuestionForm(false);
        loadQuestions();
        toast.success('Question submitted successfully!');
      }
    } catch (error) {
      console.error('Failed to create question:', error);
      toast.error('Failed to submit question');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuestion) return;

    setSubmitting(true);

    try {
      const response = await apiService.createAnswer(selectedQuestion.id, {
        content: answerForm.content,
        authorName: answerForm.authorName || 'Anonymous',
      });

      if (response.success) {
        setAnswerForm({ content: '', authorName: '' });
        setShowAnswerForm(false);
        loadQuestions();
        toast.success('Answer submitted successfully!');
      }
    } catch (error) {
      console.error('Failed to create answer:', error);
      toast.error('Failed to submit answer');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Community Q&A"
          subtitle="Ask questions and get answers from our community and experts"
        />

        {/* Ask Question Button */}
        <div className="mb-8 text-center">
          <Button
            onClick={() => setShowQuestionForm(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Ask a Question
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Questions List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                  </div>
                ))}
              </div>
            ) : questions.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No questions yet</h3>
                <p className="text-gray-600 mb-4">Be the first to ask a question!</p>
                <Button onClick={() => setShowQuestionForm(true)}>
                  Ask a Question
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {questions.map((question) => (
                  <div
                    key={question.id}
                    className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setSelectedQuestion(question)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                        {question.title}
                      </h3>
                      <span className="flex items-center text-sm text-gray-500 ml-4">
                        <Eye className="h-4 w-4 mr-1" />
                        {question._count.answers}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {question.content}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {question.authorName}
                        </span>
                        <span className="flex items-center">
                          <Tag className="h-4 w-4 mr-1" />
                          {question.category}
                        </span>
                      </div>
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(question.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Question Details Sidebar */}
          <div className="lg:col-span-1">
            {selectedQuestion ? (
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {selectedQuestion.title}
                </h3>

                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 mb-3">{selectedQuestion.content}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>By {selectedQuestion.authorName}</span>
                    <span>{formatDate(selectedQuestion.createdAt)}</span>
                  </div>
                </div>

                {/* Answers */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">
                    Answers ({selectedQuestion.answers.length})
                  </h4>

                  {selectedQuestion.answers.length === 0 ? (
                    <p className="text-gray-500 text-sm">No answers yet. Be the first to answer!</p>
                  ) : (
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {selectedQuestion.answers.map((answer) => (
                        <div key={answer.id} className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-gray-700 text-sm mb-2">{answer.content}</p>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>By {answer.authorName}</span>
                            <span>{formatDate(answer.createdAt)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Answer Form */}
                {!showAnswerForm ? (
                  <Button
                    onClick={() => setShowAnswerForm(true)}
                    variant="secondary"
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Answer This Question
                  </Button>
                ) : (
                  <form onSubmit={handleCreateAnswer} className="space-y-4">
                    <Textarea
                      label="Your Answer"
                      value={answerForm.content}
                      onChange={(e) => setAnswerForm(prev => ({ ...prev, content: e.target.value }))}
                      placeholder="Provide your answer..."
                      required
                    />
                    <FormInput
                      label="Name (optional)"
                      type="text"
                      value={answerForm.authorName}
                      onChange={(e) => setAnswerForm(prev => ({ ...prev, authorName: e.target.value }))}
                      placeholder="Anonymous"
                    />
                    <div className="flex space-x-2">
                      <Button type="submit" disabled={submitting} className="flex-1">
                        {submitting ? 'Submitting...' : 'Submit Answer'}
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          setShowAnswerForm(false);
                          setAnswerForm({ content: '', authorName: '' });
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Question</h3>
                <p className="text-gray-600 text-sm">
                  Click on any question from the list to view details and answers.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Ask Question Modal */}
        {showQuestionForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Ask a Question</h2>

                <form onSubmit={handleCreateQuestion} className="space-y-6">
                  <FormInput
                    label="Question Title"
                    type="text"
                    value={questionForm.title}
                    onChange={(e) => setQuestionForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="What's your question?"
                    required
                  />

                  <Textarea
                    label="Question Details"
                    value={questionForm.content}
                    onChange={(e) => setQuestionForm(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Provide more details about your question..."
                    required
                  />

                  <Select
                    label="Category"
                    value={questionForm.category}
                    onChange={(e) => setQuestionForm(prev => ({ ...prev, category: e.target.value }))}
                    options={categories}
                    required
                  />

                  <FormInput
                    label="Name (optional)"
                    type="text"
                    value={questionForm.authorName}
                    onChange={(e) => setQuestionForm(prev => ({ ...prev, authorName: e.target.value }))}
                    placeholder="Anonymous"
                  />

                  <div className="flex justify-end space-x-3 pt-4">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setShowQuestionForm(false);
                        setQuestionForm({ title: '', content: '', category: '', authorName: '' });
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Question'}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}