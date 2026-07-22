import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const Button = ({ onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.7}>
    <Text style={styles.buttonText}>Submit</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    marginTop: 15,
    marginLeft: 20,
    marginRight: 20,
    height: 48,
    borderRadius: 4,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 1, height: 1 },
    elevation: 1,
  },
  buttonText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
});

export default Button;
