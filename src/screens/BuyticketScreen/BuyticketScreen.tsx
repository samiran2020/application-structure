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
import BuyticketForm from './BuyticketForm';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useBackground} from '../../layout/background-context';
import {windowHeight} from '../../utils/utils';
// import MapView, {Marker, PROVIDER_DEFAULT} from 'react-native-maps';

type NavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'BuyticketScreen'
>;

type Props = {
  navigation: NavigationProp;
  route: any;
};

const BuyticketScreen = ({navigation, route}: Props) => {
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
              Buy Museum Tickets
            </Text>
            <View style={{marginTop: 20}}>
              <View
                style={{alignItems: 'center', flexDirection: 'row', gap: 8}}>
                <Ionicons
                  name="ticket-outline"
                  size={24}
                  color={Colors.yellow}
                />
                <Text
                  style={[
                    styles.headingText,
                    {marginBottom: 8, fontSize: Size.md},
                  ]}>
                  Admission Prices
                </Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: 10,
                  marginTop: 5,
                  flexWrap: 'wrap',
                }}>
                <Text style={[styles.paragraph]}>Adults: INR 50</Text>
                <Text style={[styles.paragraph]}>|</Text>
                <Text style={[styles.paragraph]}>
                  Children up to 12 years: INR 20
                </Text>
              </View>
            </View>
            <BuyticketForm />
            <View style={{marginTop: 10}}>
              <View
                style={{alignItems: 'center', flexDirection: 'row', gap: 8}}>
                <Ionicons name="time-outline" size={24} color={Colors.yellow} />
                <Text
                  style={[
                    styles.headingText,
                    {marginBottom: 8, fontSize: Size.md},
                  ]}>
                  Opening Hours
                </Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: 10,
                  marginTop: 5,
                  flexWrap: 'wrap',
                }}>
                <Text style={[styles.paragraph]}>
                  Tuesday - Sunday: 11 AM - 6 PM
                </Text>
                <View
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    borderRadius: 8,
                    padding: 15,
                    paddingHorizontal: 10,
                    flexWrap: 'wrap',
                    flexDirection: 'column',
                    marginTop: 20,
                    width: '100%',
                  }}>
                  <Text
                    style={[
                      styles.paragraph,
                      {width: '100%', fontSize: 12, letterSpacing: 1.2},
                    ]}>
                    *Monday: Closed, and National holidays: Closed.
                  </Text>
                  <Text
                    style={[
                      styles.paragraph,
                      {width: '100%', fontSize: 12, letterSpacing: 1.2},
                    ]}>
                    *Refunds not possible.
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default BuyticketScreen;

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
