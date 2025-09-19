import * as React from 'react';

declare const Input: React.ForwardRefExoticComponent<
  React.InputHTMLAttributes<HTMLInputElement> & {
    type?: string;
    className?: string;
  } & React.RefAttributes<HTMLInputElement>
>;

export { Input };
