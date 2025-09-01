import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center">
      <h1 className="text-5xl font-bold mb-4">
        Find Your Future, Today.
      </h1>
      <p className="text-xl text-gray-400 mb-8 max-w-2xl">
        Our AI-powered advisor provides personalized career and education guidance to help you navigate your path to success.
      </p>
      <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors">
        Get Started for Free
      </Link>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-2xl font-semibold mb-2">Personalized Recommendations</h3>
          <p className="text-gray-400">
            Get career and education suggestions tailored to your unique skills, interests, and personality.
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-2xl font-semibold mb-2">Expert Guidance</h3>
          <p className="text-gray-400">
            Chat with our AI advisor for real-time advice, insights, and motivational support.
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-2xl font-semibold mb-2">Comprehensive Resources</h3>
          <p className="text-gray-400">
            Explore a vast database of careers, courses, and colleges with powerful search and comparison tools.
          </p>
        </div>
      </div>
    </div>
  );
}