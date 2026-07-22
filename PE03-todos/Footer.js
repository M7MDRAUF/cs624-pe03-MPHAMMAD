import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const FILTERS = ['All', 'Active', 'Complete'];

const Footer = ({ type, changeType }) => (
  <View style={styles.footer}>
    {FILTERS.map((filter) => (
      <TouchableOpacity key={filter} onPress={() => changeType(filter)} style={styles.filterButton}>
        <Text style={[styles.filterText, type === filter && styles.filterTextActive]}>{filter}</Text>
        {type === filter && <View style={styles.underline} />}
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#ffffff',
    paddingVertical: 14,
  },
  filterButton: {
    alignItems: 'center',
  },
  filterText: {
    fontSize: 14,
    color: '#999999',
  },
  filterTextActive: {
    color: '#333333',
    fontWeight: '600',
  },
  underline: {
    marginTop: 4,
    height: 2,
    width: 30,
    backgroundColor: '#af2f2f',
  },
});

export default Footer;
