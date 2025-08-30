import React from 'react';

const Bio = ({ name, age, bio }) => {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-blue-600 mb-2">{name}</h1>
      <p className="text-gray-700 mb-1">Age: {age}</p>
      <p className="text-gray-600">{bio}</p>
    </div>
  );
};

export default Bio;