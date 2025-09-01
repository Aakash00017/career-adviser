'use client';

import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { XCircleIcon } from '@heroicons/react/24/solid';

const schema = z.object({
  careerGoals: z.string().min(1, 'Career goals are required'),
  preferredIndustries: z.array(z.string()).min(1, 'At least one industry is required'),
  salaryExpectations: z.string().optional(),
  workLifeBalance: z.string().min(1, 'Work-life balance preference is required'),
});

type FormData = z.infer<typeof schema>;

interface Props {
  data: Partial<FormData> & { preferredIndustries: string[] };
  update: (data: Partial<FormData>) => void;
  submit: () => void;
  prev: () => void;
}

const GoalsStep = ({ data, update, submit, prev }: Props) => {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      ...data,
      preferredIndustries: data.preferredIndustries || [],
    },
  });

  const [industryInput, setIndustryInput] = useState('');
  const industries = watch('preferredIndustries');

  const handleAddIndustry = () => {
    if (industryInput && !industries.includes(industryInput)) {
      const newIndustries = [...industries, industryInput];
      setValue('preferredIndustries', newIndustries, { shouldValidate: true });
      setIndustryInput('');
    }
  };

  const handleRemoveIndustry = (industryToRemove: string) => {
    const newIndustries = industries.filter((industry) => industry !== industryToRemove);
    setValue('preferredIndustries', newIndustries, { shouldValidate: true });
  };

  const onSubmit = (formData: FormData) => {
    update(formData);
    submit();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold">Career Goals</h2>
      
      <div>
        <label htmlFor="careerGoals" className="block text-sm font-medium text-gray-300">
          Describe your career goals
        </label>
        <textarea
          id="careerGoals"
          {...register('careerGoals')}
          rows={4}
          className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.careerGoals && <p className="text-red-500 text-xs mt-1">{errors.careerGoals.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300">
          Preferred Industries
        </label>
        <div className="flex gap-2 mt-1">
          <input
            type="text"
            value={industryInput}
            onChange={(e) => setIndustryInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddIndustry()}
            className="flex-grow px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., Technology, Healthcare"
          />
          <button
            type="button"
            onClick={handleAddIndustry}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {industries.map((industry) => (
            <div
              key={industry}
              className="bg-gray-700 text-white px-3 py-1 rounded-full flex items-center gap-2"
            >
              {industry}
              <button onClick={() => handleRemoveIndustry(industry)}>
                <XCircleIcon className="h-5 w-5 text-gray-400 hover:text-white" />
              </button>
            </div>
          ))}
        </div>
        {errors.preferredIndustries && <p className="text-red-500 text-xs mt-1">{errors.preferredIndustries.message}</p>}
      </div>

      <div>
        <label htmlFor="salaryExpectations" className="block text-sm font-medium text-gray-300">
          Salary Expectations (Annual, USD)
        </label>
        <input
          id="salaryExpectations"
          type="number"
          {...register('salaryExpectations')}
          className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label htmlFor="workLifeBalance" className="block text-sm font-medium text-gray-300">
          Work-Life Balance Preference
        </label>
        <select
          id="workLifeBalance"
          {...register('workLifeBalance')}
          className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select...</option>
          <option value="flexible">Flexible Hours</option>
          <option value="remote">Fully Remote</option>
          <option value="balanced">Balanced (9-to-5)</option>
          <option value="fast-paced">Fast-Paced / Demanding</option>
        </select>
        {errors.workLifeBalance && <p className="text-red-500 text-xs mt-1">{errors.workLifeBalance.message}</p>}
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
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Submit Profile
        </button>
      </div>
    </form>
  );
};

export default GoalsStep;