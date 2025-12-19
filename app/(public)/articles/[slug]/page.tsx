'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { knowledgeArticles } from '../../../lib/data';
import { apiService } from '../../../lib/api';
import { ArrowLeft, Calendar, User, Clock, Share2, BookOpen } from 'lucide-react';
import Badge from '../../../components/Badge';

interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  icon: any;
  featured: boolean;
  content: string;
}

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadArticle();
  }, [slug]);

  const loadArticle = async () => {
    try {
      setLoading(true);

      // First check static articles
      let foundArticle = knowledgeArticles.find((a) => a.slug === slug);

      // If not found in static articles, try database articles
      if (!foundArticle) {
        const response = await apiService.getArticle(slug);
        if (response.success && response.data) {
          const dbArticle = response.data;
          foundArticle = {
            id: `db-${dbArticle.id}`,
            slug: dbArticle.slug,
            title: dbArticle.title,
            excerpt: dbArticle.summary,
            category: dbArticle.category.replace('_', ' '),
            author: dbArticle.author.name,
            date: new Date(dbArticle.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }),
            readTime: '5 min',
            icon: BookOpen,
            featured: dbArticle.featured,
            content: dbArticle.content
          };
        }
      }

      if (foundArticle) {
        setArticle(foundArticle);
      } else {
        setError('Article not found');
      }
    } catch (err) {
      setError('Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <Link
            href="/articles"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Browse All Articles
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/articles"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Articles
          </Link>

          <div className="flex items-center space-x-4 mb-4">
            <Badge variant="primary">{article.category}</Badge>
            {article.featured && <Badge variant="success">Featured</Badge>}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {article.author}
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {article.date}
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {article.readTime} read
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          {/* Article excerpt/intro */}
          <div className="text-lg text-gray-700 mb-8 leading-relaxed">
            {article.excerpt}
          </div>

          {/* Article content placeholder */}
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              {article.content}
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Key Insights</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
              <li>Understanding local environmental conditions and their impact on sustainable practices</li>
              <li>Implementing community-based approaches for long-term success</li>
              <li>Building resilience through knowledge sharing and capacity development</li>
              <li>Measuring impact and adapting strategies based on real-world results</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Practical Applications</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              These insights can be directly applied in various contexts across Somali communities.
              The approaches outlined here have been tested and refined through years of field experience,
              ensuring they are both practical and effective in challenging environments.
            </p>

            <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-6">
              "Sustainable development is not just about meeting current needs, but ensuring that future generations
              can meet theirs as well. This requires innovative thinking and community-driven solutions."
            </blockquote>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Next Steps</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              To implement these practices effectively, start with a comprehensive assessment of local conditions,
              engage community stakeholders early in the process, and establish clear monitoring and evaluation mechanisms.
              Success depends on continuous learning and adaptation.
            </p>
          </div>

          {/* Share and related actions */}
          <div className="border-t border-gray-200 pt-8 mt-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </button>
              </div>
              <div className="text-sm text-gray-500">
                Last updated: {article.date}
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {knowledgeArticles
              .filter((a) => a.slug !== article.slug && a.category === article.category)
              .slice(0, 2)
              .map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  href={`/articles/${relatedArticle.slug}`}
                  className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <Badge variant="primary" className="mb-3">{relatedArticle.category}</Badge>
                  <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {relatedArticle.title}
                  </h4>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {relatedArticle.excerpt}
                  </p>
                  <div className="text-xs text-gray-500">
                    {relatedArticle.readTime} read • {relatedArticle.date}
                  </div>
                </Link>
              ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Need More Information?
          </h3>
          <p className="text-gray-600 mb-6">
            Explore our complete knowledge base or contact our experts for personalized guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/articles"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Browse All Articles
            </Link>
            <Link
              href="/contact"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              Contact Experts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
