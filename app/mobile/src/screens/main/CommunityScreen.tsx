import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl, TextInput, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { communityService } from '@/services/communityService';

export default function CommunityScreen() {
  const user = useAuthStore((state) => state.user);
  const { communityPosts, setCommunityPosts } = useAppStore();
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [newPost, setNewPost] = useState('');

  const loadPosts = async () => {
    try {
      const posts = await communityService.getCommunityPosts();
      setCommunityPosts(posts);
    } catch (error) {
      console.error('Error loading posts:', error);
    }
  };

  useEffect(() => { loadPosts(); }, []);

  const handleCreatePost = async () => {
    if (!user || !newPost.trim()) return;
    try {
      await communityService.createPost(user.id, newPost.trim());
      setNewPost('');
      setModalVisible(false);
      loadPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleLike = async (postId: string, isLiked: boolean) => {
    if (!user) return;
    try {
      if (isLiked) {
        await communityService.unlikePost(user.id, postId);
      } else {
        await communityService.likePost(user.id, postId);
      }
      loadPosts();
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const renderPost = ({ item }: any) => (
    <Card style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={24} color="#3b82f6" />
        </View>
        <View style={styles.postInfo}>
          <Text style={styles.postAuthor}>{item.user_name}</Text>
          <Text style={styles.postTime}>2h atrás</Text>
        </View>
      </View>
      <Text style={styles.postContent}>{item.content}</Text>
      {item.code_snippet && (
        <View style={styles.codeContainer}>
          <Text style={styles.codeText}>{item.code_snippet}</Text>
        </View>
      )}
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleLike(item.id, item.is_liked)}>
          <Ionicons name={item.is_liked ? 'heart' : 'heart-outline'} size={20} color={item.is_liked ? '#ef4444' : '#94a3b8'} />
          <Text style={styles.actionText}>{item.likes_count}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={20} color="#94a3b8" />
          <Text style={styles.actionText}>{item.comments_count}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-outline" size={20} color="#94a3b8" />
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.gradient}>
        <FlatList
          data={communityPosts}
          renderItem={renderPost}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadPosts} tintColor="#3b82f6" />}
          ListHeaderComponent={
            <Card style={styles.createCard}>
              <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.createButton}>
                <Ionicons name="add-circle" size={24} color="#3b82f6" />
                <Text style={styles.createText}>Compartilhe algo com a comunidade...</Text>
              </TouchableOpacity>
            </Card>
          }
        />

        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Criar Publicação</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={28} color="#fff" />
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.modalInput}
                placeholder="O que você está aprendendo?"
                placeholderTextColor="#64748b"
                value={newPost}
                onChangeText={setNewPost}
                multiline
                numberOfLines={6}
              />
              <Button title="Publicar" onPress={handleCreatePost} />
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  list: { padding: 20, gap: 16 },
  createCard: { padding: 16, marginBottom: 8 },
  createButton: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  createText: { fontSize: 16, color: '#64748b' },
  postCard: { padding: 16 },
  postHeader: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#1e40af20', alignItems: 'center', justifyContent: 'center' },
  postInfo: { flex: 1 },
  postAuthor: { fontSize: 16, fontWeight: '700', color: '#fff' },
  postTime: { fontSize: 12, color: '#64748b', marginTop: 2 },
  postContent: { fontSize: 15, color: '#e2e8f0', lineHeight: 22, marginBottom: 12 },
  codeContainer: { backgroundColor: '#0f172a', padding: 12, borderRadius: 8, marginBottom: 12 },
  codeText: { fontSize: 13, color: '#10b981', fontFamily: 'monospace' },
  postActions: { flexDirection: 'row', gap: 24, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#334155' },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionText: { fontSize: 14, color: '#94a3b8', fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1e293b', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 20 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#fff' },
  modalInput: { backgroundColor: '#0f172a', borderRadius: 12, padding: 16, fontSize: 16, color: '#e2e8f0', textAlignVertical: 'top', minHeight: 150 },
});
