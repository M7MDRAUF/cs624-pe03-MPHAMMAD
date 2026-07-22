import React, { Component } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Input from './Input';
import Heading from './Heading';
import Button from './Button';
import Todo from './Todo';
import Footer from './Footer';

class App extends Component {
  constructor() {
    super();
    this.state = {
      inputValue: '',
      todos: [],
      type: 'All',
    };
  }

  inputChange(inputValue) {
    console.log(' Input Value: ', inputValue);
    this.setState({ inputValue });
  }

  submitTodo() {
    const { inputValue, todos } = this.state;
    if (!inputValue.trim()) {
      return;
    }
    const newTodo = {
      title: inputValue.trim(),
      todoIndex: todos.length,
      complete: false,
    };
    const newTodos = [...todos, newTodo];
    console.log(' New Todo: ', newTodo);
    console.log(' Todos: ', newTodos);
    this.setState({ todos: newTodos, inputValue: '' });
  }

  doneTodo(todoIndex) {
    const newTodos = this.state.todos.map((todo) =>
      todo.todoIndex === todoIndex ? { ...todo, complete: !todo.complete } : todo
    );
    console.log(' Todos: ', newTodos);
    this.setState({ todos: newTodos });
  }

  deleteTodo(todoIndex) {
    const newTodos = this.state.todos.filter((todo) => todo.todoIndex !== todoIndex);
    console.log(' Todos: ', newTodos);
    this.setState({ todos: newTodos });
  }

  changeType(type) {
    this.setState({ type });
  }

  getVisibleTodos() {
    const { todos, type } = this.state;
    if (type === 'Active') {
      return todos.filter((todo) => !todo.complete);
    }
    if (type === 'Complete') {
      return todos.filter((todo) => todo.complete);
    }
    return todos;
  }

  render() {
    const { inputValue, type } = this.state;
    const visibleTodos = this.getVisibleTodos();
    return (
      <View style={styles.container}>
        <ScrollView keyboardShouldPersistTaps="always" style={styles.content}>
          <Heading />
          <Input
            inputValue={inputValue}
            inputChange={(text) => this.inputChange(text)}
          />
          <Button onPress={() => this.submitTodo()} />
          {visibleTodos.map((todo) => (
            <Todo
              key={todo.todoIndex}
              todo={todo}
              doneTodo={(todoIndex) => this.doneTodo(todoIndex)}
              deleteTodo={(todoIndex) => this.deleteTodo(todoIndex)}
            />
          ))}
        </ScrollView>
        <Footer type={type} changeType={(newType) => this.changeType(newType)} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    paddingTop: 60,
  },
});

export default App;
