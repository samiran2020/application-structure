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
import CustomCaptcha from '../../components/ui/custom-captcha';
import DateInputTouchable from '../../components/ui/custom-date-picker';
import {useFormik} from 'formik';
import {ticketSchema} from '../../schemas/schema';
import Toast from 'react-native-toast-message';
import {startOfDay, formatISO} from 'date-fns';
import {
  useBuyTicketMutation,
  useVerifyPaymentMutation,
} from '../../features/baseApi';
import {BuyTicketData} from '../../types/buy-ticket';
import RazorpayCheckout, {SuccessResponse} from 'react-native-razorpay';

const BuyticketForm = () => {
  const initialValues = {
    name: '',
    phone: '',
    email: '',
    adult: '',
    child: '',
    ticketdate: null,
  };
  const [inputValue, setInputValue] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [buyTicket] = useBuyTicketMutation();
  const [verifyPayment] = useVerifyPaymentMutation();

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
    validationSchema: ticketSchema,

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

      const adjustedTicketDate =
        value?.ticketdate &&
        formatISO(startOfDay(value?.ticketdate), {
          representation: 'date',
        });

      try {
        const payload = {
          ...value,
          child: Number(value.child),
          adult: Number(value.adult),
          ticketdate: adjustedTicketDate,
        };
        const res = await buyTicket(payload).unwrap();
        if (res.statusCode === 200 || res.statusCode === 201) {
          handlePayment(res?.data, value);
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

  const handlePayment = (
    res: BuyTicketData,
    value: {name: string; email: string; phone: string},
  ) => {
    const options = {
      key: res?.razorpayKey,
      amount: res?.value?.amount, // in paise
      currency: 'INR',
      name: 'Netaji Research Bureau',
      description: 'Credits towards Netaji Research Bureau',
      order_id: res?.value?.id,
      theme: {color: Colors.primary},
      prefill: {
        name: value.name,
        email: value.email,
        contact: value.phone,
      },
    };

    RazorpayCheckout.open(options)
      .then(async paymentResponse => {
        await handleSuccess(paymentResponse);
      })
      .catch(async error => {
        await handleFailed(error?.description); // Razorpay returns error as string
      });
  };

  const handleSuccess = async (response: SuccessResponse) => {
    try {
      const payload = {
        paymentId: response?.razorpay_payment_id,
        orderId: response?.razorpay_order_id,
        signature: response?.razorpay_signature,
      };

      const res = await verifyPayment(payload).unwrap();
      if (res.statusCode === 201 || res.statusCode === 200) {
        Toast.show({
          type: 'success',
          text1: 'Ticket booked successfully',
        });
      } else {
        Toast.show({type: 'error', text1: 'Error', text2: res?.message});
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Error verifying payment',
      });
    }
  };

  const handleFailed = async (description: any) => {
    Toast.show({
      type: 'error',
      text1: 'Payment Failed',
      text2: `Payment Failed: ${description}`,
    });
  };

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
        style={{backgroundColor:Colors.white, borderRadius:4, marginBottom:5}}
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
        style={{backgroundColor:Colors.white, borderRadius:4, marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.phone && errors.phone ? (
        <Text id="phone-help" style={{color: Colors.lightRed2}}>
          {errors.phone}
        </Text>
      ) : null}
      <DateInputTouchable
        date={values.ticketdate}
        setDate={(date: any) => {
          setFieldValue('ticketdate', date);
        }}
      />
      {touched.ticketdate && errors.ticketdate ? (
        <Text id="ticketdate-help" style={{color: Colors.lightRed2}}>
          {errors.ticketdate}
        </Text>
      ) : null}
      <TextInput
        label="Adults"
        mode="flat"
        keyboardType="number-pad"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('adult', text)}
        value={values?.adult.toString()}
        style={{backgroundColor:Colors.white, borderRadius:4, marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.adult && errors.adult ? (
        <Text id="adult-help" style={{color: Colors.lightRed2}}>
          {errors.adult}
        </Text>
      ) : null}
      <TextInput
        label="Child"
        mode="flat"
        keyboardType="number-pad"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('child', text)}
        value={values?.child.toString()}
        style={{backgroundColor:Colors.white, borderRadius:4, marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.child && errors.child ? (
        <Text id="child-help" style={{color: Colors.lightRed2}}>
          {errors.child}
        </Text>
      ) : null}
      <CustomCaptcha
        inputValue={inputValue}
        setInputValue={setInputValue}
        captcha={captcha}
        generateCaptcha={refreshCaptcha}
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
          <Text style={styles.cmnbuttonText}>Buy Now</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default BuyticketForm;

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
    fontSize: Size.md,
    width: '100%',
    textAlign: 'center',
    position: 'relative',
    top: -3,
  },
});
