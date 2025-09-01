'use client';

import { useState } from 'react';
import { XCircleIcon } from '@heroicons/react/24/solid';

interface Props {
  data: { interests: string[] };
  update: (data: { interests: string[] }) => void;
  next: () => void;
  prev: () => void;
}

const InterestsStep = ({ data, update, next, prev }: Props) => {
  const [interests, setInterests] = useState<string[]>(data.interests);
  const [inputValue, setInputValue] = useState('');

  const handleAddInterest = () => {
    if (inputValue && !interests.includes(inputValue)) {
      const newInterests = [...interests, inputValue];
      setInterests(newInterests);
      update({ interests: newInterests });
      setInputValue('');
    }
  };

  const handleRemoveInterest = (interestToRemove: string) => {
    const newInterests = interests.filter((interest) => interest !== interestToRemove);
    setInterests(newInterests);
    update({ interests: newInterests });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Interests</h2>
      <p className="text-gray-400">
        List your interests and hobbies. This helps in finding careers that you'll be passionate about.
      </p>
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddInterest()}
          className="flex-grow px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., Hiking, Coding, Photography"
        />
        <button
          type="button"
          onClick={handleAddInterest}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {interests.map((interest) => (
          <div
            key={interest}
            className="bg-gray-700 text-white px-3 py-1 rounded-full flex items-center gap-2"
          >
            {interest}
            <button onClick={() => handleRemoveInterest(interest)}>
              <XCircleIcon className="h-5 w-5 text-gray-400 hover:text-white" />
            </button>
          </div>
        ))}
      </div>
      <div className="flex justify-between">
        <button
          type="button"
          onClick={prev}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        >
          Back
        </button>
        <button
          type="button"
          onClick={next}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default InterestsStep;