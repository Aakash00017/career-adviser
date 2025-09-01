'use client';

import { useState } from 'react';
import { XCircleIcon } from '@heroicons/react/24/solid';

interface Props {
  data: { skills: string[] };
  update: (data: { skills: string[] }) => void;
  next: () => void;
  prev: () => void;
}

const SkillsStep = ({ data, update, next, prev }: Props) => {
  const [skills, setSkills] = useState<string[]>(data.skills);
  const [inputValue, setInputValue] = useState('');

  const handleAddSkill = () => {
    if (inputValue && !skills.includes(inputValue)) {
      const newSkills = [...skills, inputValue];
      setSkills(newSkills);
      update({ skills: newSkills });
      setInputValue('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    const newSkills = skills.filter((skill) => skill !== skillToRemove);
    setSkills(newSkills);
    update({ skills: newSkills });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Skills</h2>
      <p className="text-gray-400">
        Add skills that you possess. This will help us tailor your recommendations.
      </p>
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
          className="flex-grow px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., JavaScript, Project Management"
        />
        <button
          type="button"
          onClick={handleAddSkill}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-gray-700 text-white px-3 py-1 rounded-full flex items-center gap-2"
          >
            {skill}
            <button onClick={() => handleRemoveSkill(skill)}>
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

export default SkillsStep;