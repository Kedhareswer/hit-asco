import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  theme?: 'light' | 'dark';
}

export const Layout: React.FC<LayoutProps> = ({ children, className = '' }) => {
  return (
    <div className={`min-h-screen w-full p-4 md:p-8 lg:p-12 grid grid-cols-4 md:grid-cols-12 gap-4 ${className}`}>
       {children}
    </div>
  );
};

export const GridColumn: React.FC<{ 
  children?: React.ReactNode; 
  colSpan?: number; 
  start?: number;
  className?: string;
}> = ({ children, colSpan = 12, start, className = '' }) => {
  return (
    <div className={`${colSpan === 12 ? 'col-span-full' : ''} ${className}`} style={start ? { gridColumnStart: start, gridColumnEnd: `span ${colSpan}` } : { gridColumn: `span ${colSpan}` }}>
      {children}
    </div>
  );
};
