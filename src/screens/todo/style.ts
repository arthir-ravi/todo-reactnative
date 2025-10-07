import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20
    },
    header: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 15,
      textAlign: 'center'
    },
    inputContainer: {
      flexDirection: 'row',
      marginBottom: 15
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 5,
      padding: 10,
      marginRight: 10,
    },
    picker: {
      marginBottom: 15,
      borderRadius: 5,
      backgroundColor: '#fff',
    },
    todoItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10
    },
    todoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10
    },
    buttonsRow: {
      flexDirection: 'row',
      gap: 5
    },
    todoText: {
      fontSize: 16
    },
    completed: {
      textDecorationLine: 'line-through',
      color: 'gray'
    },
    pagination: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 20,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center'
    },
    modalBox: {
      width: '80%',
      backgroundColor: 'white',
      borderRadius: 10,
      padding: 20,
      elevation: 5
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10
    },
    modalInput: {
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 5,
      padding: 10,
      marginBottom: 15
    },
    modalButtons: {
      flexDirection: 'row',
      justifyContent: 'flex-end'
    },
    logoutButton: {
      backgroundColor: 'red',
      padding: 12,
      borderRadius: 8,
      alignItems: 'center',
      marginVertical: 10,
    },
    logoutButtonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });
  