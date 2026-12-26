import { supabase } from '@/config/supabase';
import { CommunityPost, Comment } from '@/types';

export const communityService = {
  async getCommunityPosts(limit = 20, offset = 0): Promise<CommunityPost[]> {
    const { data, error } = await supabase
      .from('community_posts')
      .select(`
        *,
        profiles (name, avatar_url),
        post_likes (count),
        post_comments (count)
      `)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return data.map(post => ({
      ...post,
      user_name: post.profiles?.name || 'Unknown',
      user_avatar: post.profiles?.avatar_url,
      likes_count: post.post_likes?.[0]?.count || 0,
      comments_count: post.post_comments?.[0]?.count || 0,
      is_liked: false, // Will be checked separately
    }));
  },

  async createPost(userId: string, content: string, codeSnippet?: string, language?: string): Promise<void> {
    const { error } = await supabase
      .from('community_posts')
      .insert({
        user_id: userId,
        content,
        code_snippet: codeSnippet,
        language,
      });

    if (error) throw error;
  },

  async likePost(userId: string, postId: string): Promise<void> {
    const { error } = await supabase
      .from('post_likes')
      .insert({
        user_id: userId,
        post_id: postId,
      });

    if (error) throw error;
  },

  async unlikePost(userId: string, postId: string): Promise<void> {
    const { error } = await supabase
      .from('post_likes')
      .delete()
      .eq('user_id', userId)
      .eq('post_id', postId);

    if (error) throw error;
  },

  async getPostComments(postId: string): Promise<Comment[]> {
    const { data, error } = await supabase
      .from('post_comments')
      .select(`
        *,
        profiles (name, avatar_url)
      `)
      .eq('post_id', postId)
      .order('created_at', { ascending: true });

    if (error) throw error;

    return data.map(comment => ({
      ...comment,
      user_name: comment.profiles?.name || 'Unknown',
      user_avatar: comment.profiles?.avatar_url,
    }));
  },

  async addComment(userId: string, postId: string, content: string): Promise<void> {
    const { error } = await supabase
      .from('post_comments')
      .insert({
        user_id: userId,
        post_id: postId,
        content,
      });

    if (error) throw error;
  },
};
