'use client';

import { useState, useEffect } from 'react';
import KnowledgeCard from '../../components/KnowledgeCard';
import SectionHeader from '../../components/SectionHeader';
import Badge from '../../components/Badge';
import { knowledgeArticles } from '../../lib/data';
import { apiService } from '../../lib/api';
import { Search, BookOpen } from 'lucide-react';
import Input from '../../components/Input';
import toast from 'react-hot-toast';

interface DatabaseArticle {
  id: number;
  title: string;
  slug: string;
  summary: string;
  category: string;
  featured: boolean;
  createdAt: string;
  author: { name: string };
}

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [databaseArticles, setDatabaseArticles] = useState<DatabaseArticle[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Farmers', 'Livestock', 'Health Issues', 'Education', 'Water', 'Drought', 'Aid Coordination', 'Community'];

  useEffect(() => {
    loadDatabaseArticles();
  }, []);

  const loadDatabaseArticles = async () => {
    try {
      const response = await apiService.getPublishedArticles();
      if (response.success) {
        setDatabaseArticles(response.data || []);
      }
    } catch (error) {
      console.error('Failed to load published articles:', error);
    } finally {
      setLoading(false);
    }
  };

  // Convert database articles to the format expected by KnowledgeCard
  const formattedDatabaseArticles = databaseArticles.map(article => ({
    id: `db-${article.id}`,
    slug: article.slug,
    title: article.title,
    excerpt: article.summary,
    category: article.category.replace('_', ' '),
    author: article.author.name,
    date: new Date(article.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }),
    readTime: '5 min', // Default read time
    icon: BookOpen, // Default icon
    featured: article.featured,
  }));

  // Combine static and database articles
  const allArticles = [...knowledgeArticles, ...formattedDatabaseArticles];

  const filteredArticles = allArticles.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      searchTerm === '' ||
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = allArticles.find((article) => article.featured);
  const regularArticles = filteredArticles.filter((article) => !article.featured);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Articles"
          subtitle="Expert insights and resources for sustainable development and humanitarian aid"
        />

        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Article */}
        {featuredArticle && selectedCategory === 'All' && searchTerm === '' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h2>
            <KnowledgeCard
              title={featuredArticle.title}
              excerpt={featuredArticle.excerpt}
              category={featuredArticle.category}
              author={featuredArticle.author}
              date={featuredArticle.date}
              readTime={featuredArticle.readTime}
              icon={featuredArticle.icon}
              slug={featuredArticle.slug}
              featured={true}
            />
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Articles Grid */}
            {regularArticles.length > 0 ? (
              <>
                <div className="mb-8 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedCategory === 'All' ? 'All Articles' : `${selectedCategory} Articles`}
                  </h2>
                  <span className="text-gray-600">
                    {regularArticles.length} article{regularArticles.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {regularArticles.map((article) => (
                    <KnowledgeCard
                      key={article.id}
                      title={article.title}
                      excerpt={article.excerpt}
                      category={article.category}
                      author={article.author}
                      date={article.date}
                      readTime={article.readTime}
                      icon={article.icon}
                      slug={article.slug}
                      featured={false}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm
                    ? `No articles match "${searchTerm}". Try a different search term.`
                    : `No articles found in the ${selectedCategory.toLowerCase()} category.`
                  }
                </p>
                {(searchTerm || selectedCategory !== 'All') && (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                    }}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Show all articles
                  </button>
                )}
              </div>
            )}

            {/* Categories Overview */}
            <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Explore by Category</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {allArticles.filter(a => a.category === 'Farmers').length}
                  </div>
                  <div className="text-gray-700 font-medium">Farmers</div>
                  <div className="text-sm text-gray-600 mt-1">Agricultural best practices</div>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {allArticles.filter(a => a.category === 'Livestock').length}
                  </div>
                  <div className="text-gray-700 font-medium">Livestock</div>
                  <div className="text-sm text-gray-600 mt-1">Animal health and breeding</div>
                </div>
                <div className="text-center p-6 bg-red-50 rounded-lg">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {allArticles.filter(a => a.category === 'Health Issues').length}
                  </div>
                  <div className="text-gray-700 font-medium">Health Issues</div>
                  <div className="text-sm text-gray-600 mt-1">Disease prevention and care</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}