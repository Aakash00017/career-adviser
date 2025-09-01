'use client';

import withAuth from '@/components/withAuth';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import RecommendationCard from '@/components/dashboard/RecommendationCard';
import ProfileSummary from '@/components/dashboard/ProfileSummary';
import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const DashboardPage = () => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await api.get('/recommendations');
        setRecommendations(response.data.recommendations);
      } catch (err) {
        setError('Failed to fetch recommendations.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  const handleGenerateRecommendations = async (type: 'career' | 'education') => {
    try {
      setLoading(true);
      const response = await api.post('/recommendations/generate', { type });
      setRecommendations(response.data.recommendations);
    } catch (err) {
      setError(`Failed to generate ${type} recommendations.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold mb-6">Your Dashboard</h1>
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => handleGenerateRecommendations('career')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Generate Career Ideas
          </button>
          <button
            onClick={() => handleGenerateRecommendations('education')}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Generate Education Paths
          </button>
        </div>

        {loading && <p>Loading recommendations...</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="space-y-6">
          {recommendations.length > 0 ? (
            recommendations.map((rec) => (
              <RecommendationCard key={rec.id} recommendation={rec} />
            ))
          ) : (
            <p>No recommendations yet. Generate some to get started!</p>
          )}
        </div>
      </div>
      <div className="space-y-8">
        <ProfileSummary />
        <div className="bg-gray-800 p-6 rounded-lg text-center">
          <h3 className="text-xl font-semibold mb-4">AI Advisor</h3>
          <ChatBubbleLeftRightIcon className="h-12 w-12 mx-auto text-blue-400 mb-4" />
          <p className="text-gray-400 mb-4">
            Have questions? Get instant guidance from our AI-powered career advisor.
          </p>
          <Link
            href="/chat"
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
          >
            Start Chat
          </Link>
        </div>
      </div>
    </div>
  );
};

export default withAuth(DashboardPage);