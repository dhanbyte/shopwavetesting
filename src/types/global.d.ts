/// <reference types="next" />
/// <reference types="next/image-types/global" />

// Add type declarations for modules without types
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.svg' {
  const content: React.FC<React.SVGProps<SVGSVGElement>>;
  export default content;
}

// Database types
declare module '@/lib/db' {
  import { Db, MongoClient } from 'mongodb';
  
  export function getDatabase(): Promise<Db>;
  export function getClient(): Promise<MongoClient>;
  export function connectToDatabase(): Promise<{ db: Db; client: MongoClient }>;
  export function closeDatabase(): Promise<void>;
}

// Button component
declare module '@/components/ui/button' {
  import * as React from 'react';
  
  export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'icon';
    asChild?: boolean;
  }
  
  const Button: React.ForwardRefExoticComponent<
    ButtonProps & React.RefAttributes<HTMLButtonElement>
  >;
  
  export { Button };
}

// Input component
declare module '@/components/ui/input' {
  import * as React from 'react';
  
  export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    type?: string;
    className?: string;
  }
  
  const Input: React.ForwardRefExoticComponent<
    InputProps & React.RefAttributes<HTMLInputElement>
  >;
  
  export { Input };
}

// Add any other global type declarations here
declare global {
  // Add global types here if needed
  interface Window {
    // Add any window extensions here
  }
}
