/* eslint-disable react-native/no-inline-styles */
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
} from 'react-native';
import {TextInput} from 'react-native-paper';
import {Colors} from '../../utils/colors';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import CustomCaptcha from '../../components/ui/custom-captcha';
import {
  useDonationMutation,
  useVerifyDonationPaymentMutation,
} from '../../features/baseApi';
import {donationSchema} from '../../schemas/schema';
import Toast from 'react-native-toast-message';
import {DonationData} from '../../types/donation';
import RazorpayCheckout, {SuccessResponse} from 'react-native-razorpay';
import {useFormik} from 'formik';

const handlePress = () => {
    Linking.openURL('https://netaji.org/terms-and-conditions/');
  };
const handlePresss = () => {
    Linking.openURL('https://netaji.org/privacy-policy/');
  };

const DonationForm = () => {
  const initialValues = {
    donationAmount: '',
    name: '',
    email: '',
    phone: '',
    pan: '',
    aadhaar: '',
    donorMessage: '',
    address: '',
    pincode: '',
    city: '',
  };
  const [inputValue, setInputValue] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [donation] = useDonationMutation();
  const [verifyDonationPayment] = useVerifyDonationPaymentMutation();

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
    validationSchema: donationSchema,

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
          pan: values.pan,
          aadhaar: values.aadhaar,
          donorMessage: values.donorMessage,
          address: values.address,
          pincode: values.pincode,
          city: values.city,
          donationAmount: Number(values.donationAmount),
        };
        const res = await donation(payload).unwrap();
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
    res: DonationData,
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

      const res = await verifyDonationPayment(payload).unwrap();
      if (res.statusCode === 201 || res.statusCode === 200) {
        Toast.show({
          type: 'success',
          text1: 'Donation added successfully',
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
        marginTop: 10,
        paddingTop: 10,
      }}>
      <View style={{marginBottom: 15}}>
        <Text
          style={{
            fontFamily: FontsSecondary.regular,
            color: Colors.yellow,
            fontWeight: '600',
            fontSize: Size.sm,
          }}>
          Donation Amount
        </Text>
        <TextInput
          label="Amount (Minimum ₹1000.00)"
          mode="flat"
          onBlur={handleBlur}
          onChangeText={text => setFieldValue('donationAmount', text)}
          value={values?.donationAmount}
          style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
          placeholderTextColor="#aaa"
        />
        {touched.donationAmount && errors.donationAmount ? (
          <Text id="donationAmount-help" style={{color: Colors.lightRed2}}>
            {errors.donationAmount}
          </Text>
        ) : null}
      </View>
      <Text
        style={{
          fontFamily: FontsSecondary.regular,
          color: Colors.yellow,
          fontWeight: '600',
          fontSize: Size.sm,
        }}>
        Donor Details
      </Text>
      <TextInput
        label="Name"
        mode="flat"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('name', text)}
        value={values?.name}
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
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
        label="PAN Number (E.G. ABCDE1234F)"
        mode="flat"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('pan', text)}
        value={values?.pan}
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.pan && errors.pan ? (
        <Text id="pan-help" style={{color: Colors.lightRed2}}>
          {errors.pan}
        </Text>
      ) : null}
      <TextInput
        label="Aadhaar Number"
        mode="flat"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('aadhaar', text)}
        value={values?.aadhaar}
        keyboardType="number-pad"
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.aadhaar && errors.aadhaar ? (
        <Text id="aadhaar-help" style={{color: Colors.lightRed2}}>
          {errors.aadhaar}
        </Text>
      ) : null}
      <Text
        style={{
          fontFamily: FontsSecondary.regular,
          color: Colors.yellow,
          fontWeight: '600',
          fontSize: Size.sm,
          marginTop: 10,
        }}>
        Address Details
      </Text>
      <TextInput
        label="Type your address"
        mode="flat"
        multiline
        numberOfLines={4}
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('address', text)}
        value={values?.address}
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5,height: 70}}
        placeholderTextColor="#aaa"
      />
      {touched.address && errors.address ? (
        <Text id="address-help" style={{color: Colors.lightRed2}}>
          {errors.address}
        </Text>
      ) : null}
      <TextInput
        label="City"
        mode="flat"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('city', text)}
        value={values?.city}
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.pincode && errors.pincode ? (
        <Text id="pincode-help" style={{color: Colors.lightRed2}}>
          {errors.pincode}
        </Text>
      ) : null}
      <TextInput
        label="PIN Code"
        mode="flat"
        onBlur={handleBlur}
        onChangeText={text => setFieldValue('pincode', text)}
        value={values?.pincode}
        keyboardType="number-pad"
        style={{backgroundColor:Colors.white, borderRadius:4,marginBottom:5}}
        placeholderTextColor="#aaa"
      />
      {touched.pincode && errors.pincode ? (
        <Text id="pincode-help" style={{color: Colors.lightRed2}}>
          {errors.pincode}
        </Text>
      ) : null}
      <CustomCaptcha
        inputValue={inputValue}
        setInputValue={setInputValue}
        captcha={captcha}
        generateCaptcha={generateCaptchaString}
      />
      <View
        style={{
          flexDirection: 'row',
          gap: 8,
          alignItems: 'flex-end',
          paddingVertical: 10,
          paddingBottom: 0,
        }}>
        <Text style={{fontFamily: FontsSecondary.regular, color: Colors.white}}>
          DECLARATION : I am an Indian citizen. By clicking 'Donate' I agree to
          the <Text style={styles.linkText} onPress={handlePress}> Terms and Conditions </Text> and <Text style={styles.linkText} onPress={handlePresss}> Privacy Policy.</Text>
        </Text>
      </View>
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
          <Text style={styles.cmnbuttonText}>Submit</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default DonationForm;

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
  linkText: {
    color: '#DDA54C',
  },

});
