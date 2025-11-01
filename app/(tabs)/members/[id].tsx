import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MEMBERS } from '@/data/members';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function MemberDetailsScreen() {

  const params = useLocalSearchParams();
  
  const memberId = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : '';

  const member = MEMBERS.find(m => m.id === memberId);

  const navigation = useNavigation();
  navigation.setOptions({
    title: member?.name || 'Member',
  });

  

  if (!member) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Member Not Found</ThemedText>
        <ThemedText type="default">No details are available for this member.</ThemedText>
      </ThemedView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['']}>

    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.name}>{member.name}</ThemedText>
      <ThemedText type="subtitle" style={styles.role}>{member.role}</ThemedText>
      <View style={styles.separator} />
      <ThemedText type="default" style={styles.bio}>{member.bio}</ThemedText>
    </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',

    backgroundColor: 'transparent'
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10
  },
  role: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16
  },
  separator: {
    height: 1,
    width: '80%',
    backgroundColor: '#EEE',
    marginVertical: 20
  },
  bio: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center'
  }
});
