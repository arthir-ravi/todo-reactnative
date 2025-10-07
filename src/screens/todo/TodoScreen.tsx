import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Button,
  Alert,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import { Picker } from '@react-native-picker/picker';
import {
  createTodo,
  deleteTodo,
  updateTodo,
  getTodos,
  Todo,
} from '../../services/todoService';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import messaging from '@react-native-firebase/messaging';
import { getAllUsers, getMe, User } from '../../services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './style';

const LIMIT = 10;

type Props = NativeStackScreenProps<RootStackParamList, 'Todo'>;

const TodoScreen: React.FC<Props> = ({ navigation }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [userRole, setUserRole] = useState<'user' | 'admin' | null>(null);
  const [allUsers, setAllUsers] = useState<{ id: string; name: string }[]>([]);
  const [selectedUserId, setSelectedUserId] = useState('all');

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editText, setEditText] = useState('');
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);


  const loadUser = async () => {
    try {
      const user: User = await getMe();
      setUserRole(user.role);
  
      if (user.role === 'admin') {
        const users: User[] = await getAllUsers();
        setAllUsers(users.map(u => ({ id: u._id, name: u.name })));
      }
    } catch (err: any) {
      console.log(err);
      navigation.navigate('Login');
    }
  };

  const fetchTodos = async () => {
    if(!userRole) return;
    setLoading(true);
    try {
      const res = await getTodos(page, LIMIT, userRole, selectedUserId !== 'all' ? selectedUserId : undefined);
      const data = res.data || [];
      setTodos(data);
      setTotalPages(res.meta?.totalPages || 1);
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    if(userRole){
      fetchTodos();
    }
  }, [page, selectedUserId, userRole]);

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      if (remoteMessage.data?.action === 'reloadTodos') fetchTodos();
    });
    return unsubscribe;
  }, []);

  const handleAddTodo = async () => {
    if (!newTodo.trim() || userRole === 'admin') return;
    try {
      const res = await createTodo({ description: newTodo });
      setTodos(prev => [res, ...prev]);
      setNewTodo('');
      fetchTodos();
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to add todo');
    }
  };

  const handleDelete = async (id: string) => {
    if(!userRole) return;
    Alert.alert('Delete Todo', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTodo(id, userRole);
            setTodos(prev => prev.filter(t => t._id !== id));
          } catch (err: any) {
            Alert.alert('Error', err.message || 'Failed to delete todo');
          }
        },
      },
    ]);
  };

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setEditText(todo.description);
    setIsEditModalVisible(true);
  };

  const handleSaveEdit = async () => {
    if (!editingTodo || !editText.trim() || !userRole) return;

    try {
      await updateTodo(editingTodo._id, { description: editText }, userRole);
      setTodos(prev =>
        prev.map(t => (t._id === editingTodo._id ? { ...t, description: editText } : t))
      );
      setIsEditModalVisible(false);
      setEditingTodo(null);
      setEditText('');
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to update todo');
    }
  };

  const toggleComplete = async (todo: Todo) => {
    if(!userRole) return;
    try {
      await updateTodo(todo._id, { complete: !todo.complete }, userRole);
      setTodos(prev =>
        prev.map(t => (t._id === todo._id ? { ...t, complete: !t.complete } : t))
      );
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to update todo');
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('access_token');
    await AsyncStorage.removeItem('fcm_token');
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{userRole === 'admin' ? 'All Users Todos' : 'My Todos'}</Text>

      {userRole !== 'admin' && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Add new todo..."
            value={newTodo}
            onChangeText={setNewTodo}
          />
          <Button title="Add" onPress={handleAddTodo} />
        </View>
      )}

      {userRole === 'admin' && (
        <Picker
          selectedValue={selectedUserId}
          onValueChange={value => {
            setSelectedUserId(value);
            setPage(1);
          }}
          style={styles.picker}
        >
          <Picker.Item label="All Todos" value="all" />
          {allUsers.map(u => (
            <Picker.Item key={u.id} label={u.name} value={u.id} />
          ))}
        </Picker>
      )}

      <FlatList
        data={todos}
        keyExtractor={item => item._id}
        ListEmptyComponent={() =>
          !loading && <Text style={{ textAlign: 'center' }}>No todos yet</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <View style={styles.todoRow}>
              {userRole !== 'admin' && (
                <CheckBox
                  value={item.complete}
                  onValueChange={() => toggleComplete(item)}
                />
              )}
              <Text style={[styles.todoText, item.complete && styles.completed]}>
                {item.description}
              </Text>
            </View>

            <View style={styles.buttonsRow}>
              <Button title="Edit" onPress={() => handleEdit(item)} />
              <Button title="Delete" color="red" onPress={() => handleDelete(item._id)} />
            </View>
          </View>
        )}
      />

      <View style={styles.pagination}>
        <Button disabled={page <= 1} title="Previous" onPress={() => setPage(page - 1)} />
        <Text>Page {page} / {totalPages}</Text>
        <Button disabled={page >= totalPages} title="Next" onPress={() => setPage(page + 1)} />
      </View>

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      <Modal
        visible={isEditModalVisible}
        transparent
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Edit Todo</Text>
            <TextInput
              value={editText}
              onChangeText={setEditText}
              style={styles.modalInput}
            />
            <View style={styles.modalButtons}>
              <Button title="Cancel" onPress={() => setIsEditModalVisible(false)} />
              <View style={{ width: 10 }} />
              <Button title="Save" onPress={handleSaveEdit} />
            </View>
          </View>
        </View>
      </Modal>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoScreen;
