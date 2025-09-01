'use client';

import { useState } from 'react';
import withAuth from '@/components/withAuth';
import PersonalInfoStep from '@/components/profile/PersonalInfoStep';
import SkillsStep from '@/components/profile/SkillsStep';
import InterestsStep from '@/components/profile/InterestsStep';
import GoalsStep from '@/components/profile/GoalsStep';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

const steps = ['Personal Info', 'Skills', 'Interests', 'Career Goals'];

const ProfileCreationPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    age: '',
    location: '',
    education: '',
    skills: [],
    interests: [],
    careerGoals: '',
    preferredIndustries: [],
    salaryExpectations: '',
    workLifeBalance: '',
  });
  const router = useRouter();

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const updateFormData = (data: any) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleSubmit = async () => {
    try {
      await api.post('/profile', formData);
      router.push('/dashboard');
    } catch (error) {
      console.error('Failed to submit profile', error);
      // Handle error state
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <PersonalInfoStep data={formData} update={updateFormData} next={nextStep} />;
      case 1:
        return <SkillsStep data={formData} update={updateFormData} next={nextStep} prev={prevStep} />;
      case 2:
        return <InterestsStep data={formData} update={updateFormData} next={nextStep} prev={prevStep} />;
      case 3:
        return <GoalsStep data={formData} update={updateFormData} submit={handleSubmit} prev={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Create Your Profile</h1>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-1">
          {steps.map((step, index) => (
            <div key={step} className={`text-sm ${index <= currentStep ? 'text-blue-400' : 'text-gray-500'}`}>
              {step}
            </div>
          ))}
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>
      <div className="bg-gray-800 p-8 rounded-lg">
        {renderStep()}
      </div>
    </div>
  );
};

export default withAuth(ProfileCreationPage);