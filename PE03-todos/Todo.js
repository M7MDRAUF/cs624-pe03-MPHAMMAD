import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Todo = ({ todo, doneTodo, deleteTodo }) => {
  const { title, todoIndex, complete } = todo;
  return (
    <View style={styles.todoContainer}>
      <Text style={[styles.todoText, complete && styles.todoTextDone]}>{title}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => doneTodo(todoIndex)}>
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteTodo(todoIndex)}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  todoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 1, height: 1 },
    elevation: 1,
  },
  todoText: {
    fontSize: 16,
    color: '#333333',
  },
  todoTextDone: {
    textDecorationLine: 'line-through',
    color: '#aaaaaa',
  },
  actions: {
    flexDirection: 'row',
  },
  doneText: {
    color: '#4CAF50',
    marginRight: 15,
    fontWeight: '600',
  },
  deleteText: {
    color: '#e74c3c',
    fontWeight: '600',
  },
});

export default Todo;
