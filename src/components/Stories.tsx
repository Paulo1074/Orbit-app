import React from 'react';

const Stories: React.FC = () => {
  const stories = [
    { id: '1', username: 'joao_silva', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop' },
    { id: '2', username: 'maria_tech', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop' },
    { id: '3', username: 'pedro_dev', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop' }
  ];

  return (
    <div className="flex space-x-4 mb-6 overflow-x-auto pb-4">
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </div>
        <span className="text-xs mt-1 text-center">Sua história</span>
      </div>
      {stories.map(story => (
        <div key={story.id} className="flex flex-col items-center flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full p-[2px]">
            <img src={story.avatar} alt={story.username} className="w-full h-full rounded-full object-cover" />
          </div>
          <span className="text-xs mt-1 truncate w-16 text-center">{story.username}</span>
        </div>
      ))}
    </div>
  );
};

export default Stories;