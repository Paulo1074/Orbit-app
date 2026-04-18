import React, { useState } from 'react';
import { Comment } from '../types';

interface PostCommentsProps {
  postId: string;
  commentCount: number;
}

const PostComments: React.FC<PostCommentsProps> = ({ postId, commentCount }) => {
  const [comments] = useState<Comment[]>([
    {
      id: '1',
      user: {
        id: '1',
        username: 'ana_maria',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop'
      },
      content: 'Que foto linda! 😍',
      createdAt: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      id: '2',
      user: {
        id: '2',
        username: 'carlos_dev',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop'
      },
      content: 'Amei o lugar! Onde fica?',
      createdAt: new Date(Date.now() - 1000 * 60 * 10)
    }
  ]);

  const formatTimeAgo = (date: Date): string => {
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    return minutes < 1 ? 'Agora' : `${minutes}m`;
  };

  return (
    <div className="border-t border-gray-100">
      {/* Add Comment */}
      <div className="flex items-center p-4 border-t border-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" 
          alt="User" 
          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
        />
        <input
          type="text"
          placeholder="Adicionar comentário..."
          className="flex-1 ml-3 bg-transparent border-none focus:ring-0 text-gray-900 placeholder-gray-500"
        />
      </div>
      
      {/* Comments List */}
      <div className="max-h-96 overflow-y-auto">
        {comments.map(comment => (
          <div key={comment.id} className="flex space-x-3 p-4 hover:bg-gray-50">
            <img 
              src={comment.user.avatar} 
              alt={comment.user.username} 
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-1">
                <span className="font-semibold text-gray-900 text-sm">{comment.user.username}</span>
                <span className="text-xs text-gray-500">• {formatTimeAgo(comment.createdAt)}</span>
              </div>
              <p className="text-sm text-gray-900 mt-1">{comment.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostComments;