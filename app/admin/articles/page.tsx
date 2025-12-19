'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import FormInput from '../../components/FormInput';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import { apiService } from '../../lib/api';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

interface Article {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  status: 'DRAFT' | 'PUBLISHED';
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  author: { name: string };
}

const categories = [
  { value: 'FARMERS', label: 'Farmers' },
  { value: 'HEALTH_ISSUES', label: 'Health Issues' },
  { value: 'LIVESTOCK', label: 'Livestock' },
  { value: 'EDUCATION', label: 'Education' },
  { value: 'WATER', label: 'Water' },
  { value: 'DROUGHT', label: 'Drought' },
  { value: 'AID_COORDINATION', label: 'Aid Coordination' },
  { value: 'COMMUNITY', label: 'Community' },
];

const columns = [
  { key: 'title' as const, header: 'Title' },
  { key: 'category' as const, header: 'Category' },
  { key: 'status' as const, header: 'Status' },
  { key: 'featured' as const, header: 'Featured' },
  { key: 'createdAt' as const, header: 'Created' },
  { key: 'actions' as const, header: 'Actions' },
];

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    summary: '',
    content: '',
    category: '',
    status: 'DRAFT',
    featured: false,
  });

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const response = await apiService.getAllArticles();
      if (response.success) {
        setArticles(response.data || []);
      }
    } catch (error) {
      console.error('Failed to load articles:', error);
      toast.error('Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await apiService.createArticle(formData);
      if (response.success) {
        setFormData({
          title: '',
          slug: '',
          summary: '',
          content: '',
          category: '',
          status: 'DRAFT',
          featured: false,
        });
        setShowForm(false);
        loadArticles();
        toast.success('Article created successfully!');
      }
    } catch (error: any) {
      console.error('Failed to create article:', error);
      toast.error(error.response?.data?.message || 'Failed to create article');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;

    setSubmitting(true);

    try {
      const response = await apiService.updateArticle(editingArticle.id, formData);
      if (response.success) {
        setFormData({
          title: '',
          slug: '',
          summary: '',
          content: '',
          category: '',
          status: 'DRAFT',
          featured: false,
        });
        setShowForm(false);
        setEditingArticle(null);
        loadArticles();
        toast.success('Article updated successfully!');
      }
    } catch (error: any) {
      console.error('Failed to update article:', error);
      toast.error(error.response?.data?.message || 'Failed to update article');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditArticle = (article: Article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      slug: article.slug,
      summary: article.summary,
      content: article.content,
      category: article.category,
      status: article.status,
      featured: article.featured,
    });
    setShowForm(true);
  };

  const handleDeleteArticle = async (id: number) => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    try {
      const response = await apiService.deleteArticle(id);
      if (response.success) {
        loadArticles();
        toast.success('Article deleted successfully!');
      }
    } catch (error) {
      console.error('Failed to delete article:', error);
      toast.error('Failed to delete article');
    }
  };

  const handleToggleStatus = async (article: Article) => {
    const newStatus = article.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';

    try {
      const response = await apiService.updateArticle(article.id, { status: newStatus });
      if (response.success) {
        setArticles(prev => prev.map(a =>
          a.id === article.id ? { ...a, status: newStatus } : a
        ));
        toast.success(`Article ${newStatus.toLowerCase()} successfully!`);
      }
    } catch (error: any) {
      console.error('Failed to update article status:', error);
      toast.error('Failed to update article status');
    }
  };

  const handleToggleFeatured = async (article: Article) => {
    const newFeatured = !article.featured;

    try {
      const response = await apiService.updateArticle(article.id, { featured: newFeatured });
      if (response.success) {
        setArticles(prev => prev.map(a =>
          a.id === article.id ? { ...a, featured: newFeatured } : a
        ));
        toast.success(`Article ${newFeatured ? 'featured' : 'unfeatured'} successfully!`);
      }
    } catch (error: any) {
      console.error('Failed to update article featured status:', error);
      toast.error('Failed to update article featured status');
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: generateSlug(title)
    }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const tableData = articles.map(article => ({
    ...article,
    title: (
      <div>
        <div className="font-medium text-gray-900 max-w-xs truncate" title={article.title}>
          {article.title}
        </div>
        <div className="text-sm text-gray-500">by {article.author.name}</div>
      </div>
    ),
    status: (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
        article.status === 'PUBLISHED'
          ? 'bg-green-100 text-green-800'
          : 'bg-yellow-100 text-yellow-800'
      }`}>
        {article.status}
      </span>
    ),
    featured: article.featured ? (
      <span className="text-yellow-500">⭐</span>
    ) : (
      <span className="text-gray-400">-</span>
    ),
    createdAt: formatDate(article.createdAt),
    actions: (
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleToggleStatus(article)}
          className={`p-1 rounded ${
            article.status === 'PUBLISHED'
              ? 'text-yellow-600 hover:bg-yellow-50'
              : 'text-green-600 hover:bg-green-50'
          }`}
          title={article.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
        >
          {article.status === 'PUBLISHED' ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        <button
          onClick={() => handleToggleFeatured(article)}
          className={`p-1 rounded ${
            article.featured
              ? 'text-yellow-600 hover:bg-yellow-50'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
          title={article.featured ? 'Unfeature' : 'Feature'}
        >
          {article.featured ? '⭐' : '☆'}
        </button>
        <button
          onClick={() => handleEditArticle(article)}
          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
          title="Edit"
        >
          <Edit className="h-4 w-4" />
        </button>
        <button
          onClick={() => handleDeleteArticle(article.id)}
          className="p-1 text-red-600 hover:bg-red-50 rounded"
          title="Delete"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    ),
  }));

  return (
    <div>
      <PageHeader
        title="Articles Management"
        description="Create and manage articles for the public knowledge base"
      />

      <div className="mb-6">
        <Button
          onClick={() => {
            setEditingArticle(null);
            setFormData({
              title: '',
              slug: '',
              summary: '',
              content: '',
              category: '',
              status: 'DRAFT',
              featured: false,
            });
            setShowForm(true);
          }}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create New Article
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                All Articles ({articles.length})
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Manage article content, status, and visibility
              </p>
            </div>

            {articles.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">📝</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No articles yet</h3>
                <p className="text-gray-600 mb-4">Create your first article to get started.</p>
                <Button onClick={() => setShowForm(true)}>
                  Create Article
                </Button>
              </div>
            ) : (
              <Table data={tableData} columns={columns} />
            )}
          </div>
        </div>
      )}

      {/* Article Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {editingArticle ? 'Edit Article' : 'Create New Article'}
              </h2>

              <form onSubmit={editingArticle ? handleUpdateArticle : handleCreateArticle} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormInput
                    label="Title"
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Article title"
                    required
                  />

                  <FormInput
                    label="Slug"
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                    placeholder="url-friendly-slug"
                    required
                  />
                </div>

                <Textarea
                  label="Summary"
                  value={formData.summary}
                  onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
                  placeholder="Brief summary of the article"
                  required
                />

                <Textarea
                  label="Content"
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Full article content (supports markdown)"
                  rows={10}
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Select
                    label="Category"
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    options={categories}
                    required
                  />

                  <Select
                    label="Status"
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    options={[
                      { value: 'DRAFT', label: 'Draft' },
                      { value: 'PUBLISHED', label: 'Published' },
                    ]}
                    required
                  />

                  <div className="flex items-center space-x-2 pt-8">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={formData.featured}
                      onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                      className="rounded"
                    />
                    <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                      Featured Article
                    </label>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setShowForm(false);
                      setEditingArticle(null);
                      setFormData({
                        title: '',
                        slug: '',
                        summary: '',
                        content: '',
                        category: '',
                        status: 'DRAFT',
                        featured: false,
                      });
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? 'Saving...' : (editingArticle ? 'Update Article' : 'Create Article')}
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