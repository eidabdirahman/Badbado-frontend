'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import { apiService } from '../../lib/api';
import { Eye, EyeOff, MessageCircle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Question {
  id: number;
  title: string;
  content: string;
  category: string;
  authorName: string;
  isVisible: boolean;
  createdAt: string;
  answers: Answer[];
  _count: { answers: number };
}

interface Answer {
  id: number;
  content: string;
  authorName: string;
  isVisible: boolean;
  createdAt: string;
}

const columns = [
  { key: 'title' as const, header: 'Question' },
  { key: 'category' as const, header: 'Category' },
  { key: 'authorName' as const, header: 'Author' },
  { key: 'answers' as const, header: 'Answers' },
  { key: 'createdAt' as const, header: 'Date' },
  { key: 'visibility' as const, header: 'Status' },
  { key: 'actions' as const, header: 'Actions' },
];

export default function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const response = await apiService.getAllQuestions();
      if (response.success) {
        setQuestions(response.data || []);
      }
    } catch (error) {
      console.error('Failed to load questions:', error);
      toast.error('Failed to load questions');
    } finally {
      setLoading(false);
    }
  };

  const toggleQuestionVisibility = async (questionId: number, isVisible: boolean) => {
    try {
      const response = await apiService.toggleQuestionVisibility(questionId, !isVisible);
      if (response.success) {
        setQuestions(prev => prev.map(q =>
          q.id === questionId ? { ...q, isVisible: !isVisible } : q
        ));
        toast.success(`Question ${!isVisible ? 'shown' : 'hidden'} successfully`);
      }
    } catch (error) {
      console.error('Failed to toggle question visibility:', error);
      toast.error('Failed to update question visibility');
    }
  };

  const toggleAnswerVisibility = async (answerId: number, isVisible: boolean) => {
    try {
      const response = await apiService.toggleAnswerVisibility(answerId, !isVisible);
      if (response.success) {
        setQuestions(prev => prev.map(q => ({
          ...q,
          answers: q.answers.map(a =>
            a.id === answerId ? { ...a, isVisible: !isVisible } : a
          )
        })));
        toast.success(`Answer ${!isVisible ? 'shown' : 'hidden'} successfully`);
      }
    } catch (error) {
      console.error('Failed to toggle answer visibility:', error);
      toast.error('Failed to update answer visibility');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const tableData = questions.map(question => ({
    ...question,
    title: (
      <div>
        <div className="font-medium text-gray-900 max-w-xs truncate" title={question.title}>
          {question.title}
        </div>
        <div className="text-sm text-gray-500 max-w-xs truncate" title={question.content}>
          {question.content}
        </div>
      </div>
    ),
    answers: question._count.answers,
    createdAt: formatDate(question.createdAt),
    visibility: (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
        question.isVisible
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800'
      }`}>
        {question.isVisible ? 'Visible' : 'Hidden'}
      </span>
    ),
    actions: (
      <div className="flex items-center space-x-2">
        <button
          onClick={() => toggleQuestionVisibility(question.id, question.isVisible)}
          className={`p-1 rounded ${
            question.isVisible
              ? 'text-red-600 hover:bg-red-50'
              : 'text-green-600 hover:bg-green-50'
          }`}
          title={question.isVisible ? 'Hide question' : 'Show question'}
        >
          {question.isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        <button
          onClick={() => setSelectedQuestion(question)}
          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
          title="View details"
        >
          <MessageCircle className="h-4 w-4" />
        </button>
      </div>
    ),
  }));

  return (
    <div>
      <PageHeader
        title="Questions Management"
        description="Moderate community questions and answers"
      />

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                All Questions ({questions.length})
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Manage visibility of questions and answers
              </p>
            </div>

            {questions.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No questions yet</h3>
                <p className="text-gray-600">Questions will appear here once users start asking.</p>
              </div>
            ) : (
              <Table data={tableData} columns={columns} />
            )}
          </div>
        </div>
      )}

      {/* Question Details Modal */}
      {selectedQuestion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Question Details</h2>
                <button
                  onClick={() => setSelectedQuestion(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <Trash2 className="h-6 w-6" />
                </button>
              </div>

              {/* Question */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{selectedQuestion.title}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    selectedQuestion.isVisible
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedQuestion.isVisible ? 'Visible' : 'Hidden'}
                  </span>
                </div>
                <p className="text-gray-700 mb-3">{selectedQuestion.content}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span>By {selectedQuestion.authorName}</span>
                    <span>Category: {selectedQuestion.category}</span>
                  </div>
                  <span>{formatDate(selectedQuestion.createdAt)}</span>
                </div>
              </div>

              {/* Answers */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">
                  Answers ({selectedQuestion.answers.length})
                </h3>

                {selectedQuestion.answers.length === 0 ? (
                  <p className="text-gray-500">No answers yet.</p>
                ) : (
                  <div className="space-y-4">
                    {selectedQuestion.answers.map((answer) => (
                      <div key={answer.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">
                            Answer by {answer.authorName}
                          </span>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              answer.isVisible
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {answer.isVisible ? 'Visible' : 'Hidden'}
                            </span>
                            <button
                              onClick={() => toggleAnswerVisibility(answer.id, answer.isVisible)}
                              className={`p-1 rounded ${
                                answer.isVisible
                                  ? 'text-red-600 hover:bg-red-50'
                                  : 'text-green-600 hover:bg-green-50'
                              }`}
                              title={answer.isVisible ? 'Hide answer' : 'Show answer'}
                            >
                              {answer.isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-2">{answer.content}</p>
                        <span className="text-xs text-gray-500">
                          {formatDate(answer.createdAt)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end mt-6">
                <Button onClick={() => setSelectedQuestion(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}