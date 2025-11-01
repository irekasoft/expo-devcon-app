import React from 'react';

import { Text, View, ScrollView } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Link } from 'expo-router';

const AboutScreen = () => {
  return (    
    <SafeAreaView
      style={{
        flex: 1,
      }}
      edges={['top']}
    >
      <ScrollView style={{ backgroundColor: 'white', padding: 16 }}>

        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Styling in React Native </Text>
        <Text style={{ fontSize: 16, fontWeight: 'normal' }}>1. We use the StyleSheet object to style our components.</Text>

        <Link href="/modal">
          <Text style={{ fontSize: 16, fontWeight: 'normal', color: 'blue' }}>
            Go to Home
          </Text>
        </Link>

        <View style={{ width: 100, height: 100, backgroundColor: 'red', 
          marginTop: 20, 
          padding: 10,
          marginBottom: 20,
          borderRadius: 10,
          width: '100%',
         }}>
          <Text style={{ fontSize: 16, fontWeight: 'normal', color: 'white' }}>
          We use Flexbox to style our components.          
          </Text>
        </View>

        <Text style={{ fontSize: 16, fontWeight: 'normal' }}>
          2. We can also use the inline style prop to style our components.
        </Text>

        <View 
          style={{ 
            width: 100, 
            height: 300, 
            backgroundColor: 'blue', 
            marginTop: 20, 
            marginBottom: 100
          }}></View>
      
      </ScrollView>
    </SafeAreaView>
    
  );
};

export default AboutScreen;