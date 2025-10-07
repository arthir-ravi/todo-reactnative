import React from 'react';
import { View, Text, TextInput, Alert, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { registerUser, RegisterData } from '../../services/authService';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { styles } from './style';
import { Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { createRegisterSchema } from '../../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
 const { t } = useTranslation('translation');

 const initialValues: RegisterData = {
   name: '',
   email: '',
   password: '',
   role: 'user',
 };

 const handleRegister = async (values: RegisterData) => {
   try {
     const res = await registerUser(values);
     Alert.alert('Success', res.message || 'Registered successfully');
     navigation.navigate('Login');
   } catch (err: any) {
     Alert.alert('Error', err.message || 'Something went wrong');
   }
 };

 return (
   <ScrollView contentContainerStyle={styles.container}>
     <Image
       source={require('../../asset/login-image.png')}
       style={styles.topImage}
     />

     <Formik
       initialValues={initialValues}
       validationSchema={createRegisterSchema}
       onSubmit={handleRegister}
     >
       {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
         <>
           <Text style={styles.title}>{t('register_title')}</Text>

           <TextInput
             placeholder={t('name_is_required')}
             value={values.name}
             onChangeText={handleChange('name')}
             onBlur={handleBlur('name')}
             style={styles.input}
           />
           {errors.name && touched.name && (<Text style={styles.errorText}>{errors.name}</Text>)}

           <TextInput
             placeholder={t('email_is_required')}
             value={values.email}
             onChangeText={handleChange('email')}
             onBlur={handleBlur('email')}
             style={styles.input}
             keyboardType="email-address"
             autoCapitalize="none"
           />
           {errors.email && touched.email && (<Text style={styles.errorText}>{errors.email}</Text>)}

           <TextInput
             placeholder={t('password_required')}
             value={values.password}
             onChangeText={handleChange('password')}
             onBlur={handleBlur('password')}
             style={styles.input}
             secureTextEntry
           />
           {errors.password && touched.password && (<Text style={styles.errorText}>{errors.password}</Text>)}
          
           <Text style={styles.label}>Select Role:</Text>

           <Picker
             selectedValue={values.role}
             onValueChange={(itemValue) => setFieldValue('role', itemValue)}
             style={styles.picker}>
                 <Picker.Item label="User" value="user" />
                 <Picker.Item label="Admin" value="admin" />
           </Picker>

           <TouchableOpacity style={styles.button} onPress={handleSubmit as any}>
             <Text style={styles.buttonText}>{t('register_button')}</Text>
           </TouchableOpacity>

           <Text
             style={styles.link}
             onPress={() => navigation.navigate('Login')}>
                 {t('already_have_account')}
           </Text>
         </>
       )}
     </Formik>
   </ScrollView>
 );
};


export default RegisterScreen;

