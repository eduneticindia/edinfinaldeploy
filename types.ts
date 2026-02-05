// Fix: Imported React to provide the React namespace for React.ReactNode
import React from 'react';

export interface LearningPillar {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ProgramStage {
  title: string;
  age: string;
  focus: string;
  features: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

// Fix: Added Course interface to resolve errors in CourseSection.tsx and EnrollModal.tsx
export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  instructor: string;
  price?: number;
}