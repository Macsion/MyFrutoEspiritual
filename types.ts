import React from 'react';

export interface Virtue {
  id: keyof Scores;
  name: string;
  question: string;
  description: string;
  verses: string[];
  tips: string[];
  // Fix: Updated the 'icon' property type to 'React.FC' to match the type of the icon components.
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface Scores {
  amor: number;
  gozo: number;
  paz: number;
  paciencia: number;
  benignidad: number;
  bondad: number;
  fe: number;
  mansedumbre: number;
  templanza: number;
}

export interface AssessmentData {
  scores: Scores;
  date: string;
}