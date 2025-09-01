'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';
import { PencilIcon } from '@heroicons/react/24/outline';

const ProfileSummary = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/users/me');
        setProfile(response.data);
      } catch (error) {
        console.error('Failed to fetch profile summary');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <div className="bg-gray-800 p-6 rounded-lg">Loading profile...</div>;
  }

  if (!profile) {
    return (
      <div className="bg-gray-800 p-6 rounded-lg">
        <p>Could not load profile summary.</p>
        <Link href="/profile" className="text-blue-400 hover:underline">
          Create your profile now
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Your Profile</h3>
        <Link href="/profile" className="text-blue-400 hover:text-blue-300">
          <PencilIcon className="h-5 w-5" />
        </Link>
      </div>
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-gray-400">Skills</h4>
          <div className="flex flex-wrap gap-2 mt-1">
            {profile.profile?.skills.slice(0, 5).map((skill: string) => (
              <span key={skill} className="bg-gray-700 text-xs px-2 py-1 rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-gray-400">Interests</h4>
          <div className="flex flex-wrap gap-2 mt-1">
            {profile.profile?.interests.slice(0, 5).map((interest: string) => (
              <span key={interest} className="bg-gray-700 text-xs px-2 py-1 rounded-full">
                {interest}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-gray-400">Career Goals</h4>
          <p className="text-gray-300 mt-1 truncate">
            {profile.profile?.careerGoals || 'Not set'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileSummary;