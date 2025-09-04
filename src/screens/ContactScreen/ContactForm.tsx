/* eslint-disable react-native/no-inline-styles */
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {TextInput} from 'react-native-paper';
import {Colors} from '../../utils/colors';
import {FontsPrimery} from '../../constants';
import {Size} from '../../utils/fontSize';
import {usePostContactUsMutation} from '../../features/baseApi';
import Toast from 'react-native-toast-message';
import {useFormik} from 'formik';
import {contactSchema} from '../../schemas/schema';
import CustomCaptcha from '../../components/ui/custom-captcha';

const ContactForm = () => {
  const initialValues = {
    name: '',
    email: '',
    phone: '',
    message: '',
  };
  const [inputValue, setInputValue] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [postContactUs] = usePostContactUsMutation();

  const generateCaptchaString = () => {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let randomStr = '';
    for (let i = 0; i < 6; i++) {
      randomStr += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return randomStr;
  };

  const refreshCaptcha = () => {
    setCaptcha(generateCaptchaString());
  };

  // Form handling & validation using formik & yup schemas
  const {
    values,
    errors,
    handleBlur,
    touched,
    setFieldValue,
    handleSubmit,
    isSubmitting,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: contactSchema,

    onSubmit: async (value, action) => {
      if (inputValue !== captcha) {
        Toast.show({
          type: 'error',
          text1: 'Incorrect CAPTCHA',
          text2: 'Please try again.',
        });
        refreshCaptcha();
        setInputValue('');
        return;
      }
      try {
        const payload = {
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: values.message,
        };
        const res = await postContactUs(payload).unwrap();
        if (res.statusCode === 200 || res.statusCode === 201) {
          Toast.show({
            type: 'success',
            text1: '🎉 Request submitted successfully.',
          });
        } else {
          Toast.show({type: 'error', text1: 'Error', text2: res?.message});
        }
      } catch (error: any) {
        Toast.show({
          type: 'error',
          text1: 'Submission Failed',
          text2: error?.message || 'Unknown error',
        });
      } finally {
        action.resetForm();
        refreshCaptcha();
        setInputValue('');
      }
    },
  });

  useEffect(() => {
    setCaptcha(generateCaptchaString());
  }, []);
  return (
    <View
      style={{
        padding: 15,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 15,
        marginTop: 20,
        paddingTop: 10,
      }}>

      <TextInput
        label="Name"
        mode="flat"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('name', text)}
        value={values?.name}
        style={{backgroundColor:Colors.white, borderRadius:4, marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.name && errors.name ? (
        <Text id="name-help" style={{color: Colors.lightRed2}}>
          {errors.name}
        </Text>
      ) : null}

      <TextInput
        label="Email"
        mode="flat"
        keyboardType="email-address"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('email', text)}
        value={values?.email}
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.email && errors.email ? (
        <Text id="email-help" style={{color: Colors.lightRed2}}>
          {errors.email}
        </Text>
      ) : null}
      <TextInput
        label="Phone"
        mode="flat"
        onBlur={handleBlur}
        onChangeText={text => {
          // Only allow digits and trim to 10 characters
          const cleaned = text.replace(/[^0-9]/g, '').slice(0, 10);
          setFieldValue('phone', cleaned);
        }}
        value={values?.phone}
        maxLength={10}
        keyboardType="number-pad"
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.phone && errors.phone ? (
        <Text id="phone-help" style={{color: Colors.lightRed2}}>
          {errors.phone}
        </Text>
      ) : null}
      <TextInput
        label="Message"
        mode="flat"
        multiline
        numberOfLines={4}
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('message', text)}
        value={values?.message}
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5,height: 80, fontSize:16}}
        placeholderTextColor="#aaa"
      />
      {touched.message && errors.message ? (
        <Text id="message-help" style={{color: Colors.lightRed2}}>
          {errors.message}
        </Text>
      ) : null}
      <CustomCaptcha
        inputValue={inputValue}
        setInputValue={setInputValue}
        captcha={captcha}
        generateCaptcha={generateCaptchaString}
      />
      <TouchableOpacity
        style={[styles.CmnButton, isSubmitting && {opacity: 0.6}]}
        onPress={() => handleSubmit()}
        disabled={isSubmitting}>
        {isSubmitting ? (
          <View
            style={{
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <ActivityIndicator color="#fff" />
          </View>
        ) : (
          <Text style={styles.cmnbuttonText}>Submit A Request</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default ContactForm;

const styles = StyleSheet.create({
  CmnButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Colors.yellow,
    padding: 8,
    borderRadius: 5,
    marginTop: 10,
    width: '100%',
    height: 50,
  },

  cmnbuttonText: {
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
    fontSize: Size.sm,
    width: '100%',
    textAlign: 'center',
    position: 'relative',
    top: -3,
  },
});
