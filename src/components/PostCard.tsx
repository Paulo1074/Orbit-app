import React, { useState } from 'react';
import { Post } from '../types';
import PostActions from './PostActions';
import PostComments from './PostComments';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike }) => {
  const [showComments, setShowComments] = useState(false);

  const formatTimeAgo = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Agora';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
  };

  return (
    <article className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center p-6 space-x-3">
        <img 
          src={post.user.avatar} 
          alt={post.user.username} 
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center space-x-1">
            <span className="font-semibold text-gray-900 truncate">{post.user.fullName}</span>
            {post.user.verified && (
              <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <span className="text-sm text-gray-500">@{post.user.username} • {formatTimeAgo(post.createdAt)}</span>
        </div>
      </div>

      {/* Content */}
      {post.content && (
        <div className="px-6 pb-4">
          <p className="text-gray-900 leading-relaxed">{post.content}</p>
        </div>
      )}

      {/* Image */}
      {post.image && (
        <div className="bg-gray-100">
          <img 
            src={post.image} 
            alt="" 
            className="w-full aspect-[1.4] object-cover"
          />
        </div>
      )}

      {/* Actions */}
      <PostActions 
        post={post} 
        onLike={onLike}
        onComment={() => setShowComments(!showComments)}
      />

      {/* Comments */}
      {showComments && (
        <PostComments 
          postId={post.id}
          commentCount={post.comments}
        />
      )}
    </article>
  );
};

export default PostCard;