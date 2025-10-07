import React from 'react';
import { View, Text, TextInput, Alert, TouchableOpacity } from 'react-native';
import { loginUser, LoginData, saveFcmToken } from '../../services/authService';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import messaging from '@react-native-firebase/messaging'
import { styles } from './style';
import { Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { createLoginSchema } from '../../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation('translation');

  const initialValues: LoginData = { email: '', password: '' };

  const handleLogin = async (values: LoginData) => {
    try {
      const res = await loginUser(values);
      if (res.access_token) {
        Alert.alert('Success', 'Logged in successfully');
        const fcmToken = await messaging().getToken();
        console.log('FCM token:', fcmToken);
        await saveFcmToken(fcmToken);
        navigation.replace('Todo');
      }
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Login failed');
    }
  };

  return (
    <View style={styles.container}>
      <Formik
        initialValues={initialValues}
        validationSchema={createLoginSchema} 
        onSubmit={handleLogin}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <Text style={styles.title}>{t('login_title')}</Text>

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

            <TouchableOpacity style={styles.button} onPress={handleSubmit as any}>
              <Text style={styles.buttonText}>{t('login_button')}</Text>
            </TouchableOpacity>

            <Text
              style={styles.link}
              onPress={() => navigation.navigate('Register')}>
                  {t('dont_have_account')}
            </Text>
          </>
        )}
      </Formik>
    </View>
  );
};

export default LoginScreen;