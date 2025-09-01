import { BriefcaseIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

interface Props {
  recommendation: any;
}

const RecommendationCard = ({ recommendation }: Props) => {
  const isCareer = recommendation.type === 'career';
  const item = isCareer ? recommendation.careerPath : recommendation.educationProgram;

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center mb-4">
        {isCareer ? (
          <BriefcaseIcon className="h-8 w-8 text-blue-400 mr-4" />
        ) : (
          <AcademicCapIcon className="h-8 w-8 text-green-400 mr-4" />
        )}
        <div>
          <h3 className="text-xl font-bold">{item.title}</h3>
          {isCareer ? (
            <p className="text-gray-400">{item.industry}</p>
          ) : (
            <p className="text-gray-400">{item.institution}</p>
          )}
        </div>
        <div className="ml-auto text-right">
          <p className="text-lg font-semibold text-yellow-400">{recommendation.score.toFixed(1)}%</p>
          <p className="text-sm text-gray-500">Match Score</p>
        </div>
      </div>
      <p className="text-gray-300 mb-4">{item.description}</p>
      <div className="border-t border-gray-700 pt-4">
        <h4 className="font-semibold mb-2">Reasoning:</h4>
        <p className="text-gray-400 italic">"{recommendation.reasoning}"</p>
      </div>
    </div>
  );
};

export default RecommendationCard;