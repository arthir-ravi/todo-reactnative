import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 25,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    padding: 12,
    borderRadius: 25,
    backgroundColor: '#f1f1f1',
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#6C63FF',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  link: {
    marginTop: 10,
    color: '#6C63FF',
    textAlign: 'center',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginTop: -5,
    marginBottom: 10,
  },
  });
  