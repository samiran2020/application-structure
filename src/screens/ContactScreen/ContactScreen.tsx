/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Animated,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
// import Feather from 'react-native-vector-icons/Feather';
import {Colors} from '../../utils/colors';
// import { FontsPrimery, FontsSecondary } from '../../constants';
// import { Size } from '../../utils/fontSize';
import LinearGradient from 'react-native-linear-gradient';

import {AppStackParamList} from '../../utils/types';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import ContactForm from './ContactForm';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useBackground} from '../../layout/background-context';
// import MapView, {Marker, PROVIDER_DEFAULT} from 'react-native-maps';

type NavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'ContactScreen'
>;

type Props = {
  navigation: NavigationProp;
  route: any;
};

const ContactScreen = ({navigation, route}: Props) => {
  const {setBgColor} = useBackground();
  const scrollY = useRef(new Animated.Value(0)).current;
  scrollY.addListener(({value}) => {
    setBgColor(value > 50 ? '#000' : 'transparent');
  });

  useEffect(() => {
    setBgColor('transparent');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView style={[styles.container]}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="light-content"
      />
      <LinearGradient colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}>
        <Animated.ScrollView
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {y: scrollY}}}],
            {useNativeDriver: false},
          )}
          scrollEventThrottle={16}>
          <View style={styles.contactFormBody}>
            <Text style={[styles.headingText, {marginBottom: 8}]}>
              Send Us a Message
            </Text>
            <Text style={styles.paragraph}>
              Fill out the form and a member form our team will get back to you
              within 24 hours.
            </Text>
            <ContactForm />
          </View>
          <View style={styles.contactinfo}>
            <Text style={[styles.headingText, {marginBottom: 8}]}>
              Netaji Bhawan
            </Text>
            <Text style={styles.paragraph}>
              38/2, Lala Lajpat Rai (Elgin) Sarani, Kolkata- 700 020, West
              Bengal, India
            </Text>
            <View style={styles.iconText}>
              <Feather name="mail" size={20} color={Colors.white} />
              <Text style={styles.paragraph}>office@netaji.org</Text>
            </View>
            {/* <View style={styles.iconText}>
              <Feather name="mail" size={20} color={Colors.white} />
              <Text style={styles.paragraph}>nrbkolkata@gmail.com</Text>
            </View> */}
            <View style={styles.iconText}>
              <Feather name="phone" size={20} color={Colors.white} />
              <Text style={styles.paragraph}>+ 91 33 2486 8139</Text>
            </View>
            <View style={styles.iconText}>
              <AntDesign name="printer" size={20} color={Colors.white} />
              <Text style={styles.paragraph}>+ 91 33 2486 8070</Text>
            </View>
          </View>
          <View>
            {/* <MapView
              provider={PROVIDER_DEFAULT}
              initialRegion={location}>
              <Marker coordinate={location} title="Our Location" />
            </MapView> */}
          </View>
        </Animated.ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default ContactScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    position: 'relative',
  },
  contactFormBody: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    paddingTop: 100,
  },
  headingText: {
    fontSize: Size.lg,
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
    marginBottom: 15,
    textTransform: 'capitalize',
  },
  paragraph: {
    fontSize: Size.sm,
    color: Colors.white,
    lineHeight: 23,
    fontFamily: FontsSecondary.regular,
  },
  contactinfo: {
    padding: 20,
    paddingTop: 0,
  },
  iconText: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 10,
    marginTop: 10,
  },
  map: {flex: 1},
});
