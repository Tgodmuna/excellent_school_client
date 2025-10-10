import React from 'react';

const GenericBTN: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({
  children,
  className = `p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md shadow-black transition-all duration-300 lg:hover:cursor-pointer`,
}) => {
  return (
    <div>
      <button className={`${className}`}> {children}</button>
    </div>
  );
};

export default GenericBTN;
