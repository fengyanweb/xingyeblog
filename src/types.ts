/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  viewCount: number;
  likeCount: number;
  favoriteCount: number;
  isPinned?: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  articleId: string;
  username: string;
  avatar: string; // URL or preset avatar name
  content: string;
  isBot?: boolean; // True if replied by Gemini AI Mascot
  createdAt: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  likes: number;
  createdAt?: string;
  commentsCount?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  content: string;
  createdAt: string;
}
