import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  topImage: {
    width: 370,
    height: 370,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  title: {
    fontSize: 26,
    marginBottom: 25,
    textAlign: 'center',
    fontWeight: '700',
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
  label: {
    marginBottom: 5,
    fontWeight: '600',
    color: '#555',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    marginBottom: 20,
    backgroundColor: '#f1f1f1',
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
    paddingBottom: 55,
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
