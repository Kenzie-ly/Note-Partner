import { Ionicons } from '@expo/vector-icons'; // Assuming you are using Expo
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CustomHeader() {
  const [searchText, setSearchText] = useState<string>("");

  return (
        <View style={styles.headerOutline}>
          
          {/* Hamburger Menu */}
          <TouchableOpacity>
            <Ionicons name="menu-outline" size={45} color="#E0E0E0" />
          </TouchableOpacity>

          {/* Search/Input Bar */}
          <TextInput 
            style={styles.searchBar}
            placeholderTextColor="#888"
            onChangeText={setSearchText}
            placeholder='Search'
            value={searchText}
            onBlur={() => setSearchText("")}
          />

          {/* Profile Letter */}
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileText}>A</Text>
          </TouchableOpacity>

        </View>
  );
}

const styles = StyleSheet.create({
  headerOutline: {
    paddingHorizontal: 12,
    backgroundColor: '#000000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchBar: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 4,
    marginHorizontal: 15,
    color: '#FFFFFF',
    paddingHorizontal: 10,
    height:40
  },
  profileButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 4,
  },
  profileText: {
    color: '#E0E0E0',
    fontSize: 24,
    fontWeight: '300', // Gives it that thin, elegant look
    fontFamily: 'System', 
  }
});