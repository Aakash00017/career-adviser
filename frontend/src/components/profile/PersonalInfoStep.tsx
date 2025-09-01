'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  age: z.string().min(1, 'Age is required'),
  location: z.string().min(1, 'Location is required'),
  education: z.string().min(1, 'Education is required'),
});

type FormData = z.infer<typeof schema>;

interface Props {
  data: Partial<FormData>;
  update: (data: Partial<FormData>) => void;
  next: () => void;
}

const PersonalInfoStep = ({ data, update, next }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: data,
  });

  const onSubmit = (formData: FormData) => {
    update(formData);
    next();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold">Personal Information</h2>
      <div>
        <label htmlFor="age" className="block text-sm font-medium text-gray-300">
          Age
        </label>
        <input
          id="age"
          type="number"
          {...register('age')}
          className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
      </div>
      <div>
        <label htmlFor="location" className="block text-sm font-medium text-gray-300">
          Location (City, Country)
        </label>
        <input
          id="location"
          type="text"
          {...register('location')}
          className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
      </div>
      <div>
        <label htmlFor="education" className="block text-sm font-medium text-gray-300">
          Highest Level of Education
        </label>
        <select
          id="education"
          {...register('education')}
          className="mt-1 block w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select...</option>
          <option value="High School">High School</option>
          <option value="Associate's Degree">Associate's Degree</option>
          <option value="Bachelor's Degree">Bachelor's Degree</option>
          <option value="Master's Degree">Master's Degree</option>
          <option value="Doctorate">Doctorate</option>
        </select>
        {errors.education && <p className="text-red-500 text-xs mt-1">{errors.education.message}</p>}
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Next
        </button>
      </div>
    </form>
  );
};

export default PersonalInfoStep;