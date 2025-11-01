import React from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { router } from 'expo-router';

import { SafeAreaView } from 'react-native-safe-area-context';

import { MEMBERS } from '@/data/members';

export default function MembersScreen() {

  const handlePressMember = (memberId: string) => {
    router.push({
      pathname: '/members/[id]',
      params: { id: memberId }
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['']}>
    <ThemedView style={styles.container}>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 4,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderColor: '#eee',
        marginBottom: 10
      }}>
        <ThemedText type="subtitle" style={{ fontWeight: 'bold', fontSize: 18 }}>
          Members
        </ThemedText>
        {/* Placeholder for navigation buttons */}
        <View style={{ flexDirection: 'row' }}>
          {/* Example Nav Button (could add actual navigation as needed) */}
          <TouchableOpacity style={{ marginRight: 16 }} onPress={() => router.push('/explore')}>
            <ThemedText type="link" style={{ color: '#007AFF' }}>Explore</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/')}>
            <ThemedText type="link" style={{ color: '#007AFF' }}>Home</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
      
      <ThemedText type="title" style={styles.title}>Member List</ThemedText>
      <FlatList
        data={MEMBERS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.memberItem}
            onPress={() => handlePressMember(item.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.memberName}>{item.name}</Text>
            <ThemedText type="subtitle" style={styles.memberRole}>{item.role}</ThemedText>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 18,
    backgroundColor: 'transparent'
  },
  title: {
    marginBottom: 20,
    fontSize: 26,
    fontWeight: 'bold',
    padding: 18,
  },
  memberItem: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#F3F2F8'
  },
  memberName: {
    fontSize: 18,
    fontWeight: '600'
  },
  memberRole: {
    fontSize: 14,
    color: '#888',
    marginTop: 4
  },
  separator: {
    height: 12
  }
});