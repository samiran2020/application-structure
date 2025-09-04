/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {Colors} from '../../utils/colors';
import LinearGradient from 'react-native-linear-gradient';
import {AppStackParamList} from '../../utils/types';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import {useBackground} from '../../layout/background-context';
import DonationForm from './DonationForm';

type NavigationProp = NativeStackNavigationProp<
  AppStackParamList,
  'DonationScreen'
>;

type Props = {
  navigation: NavigationProp;
  route: any;
};

const DonationScreen = ({navigation, route}: Props) => {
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
              Donation for Netaji Research Bureau
            </Text>
            <DonationForm />
          </View>
        </Animated.ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default DonationScreen;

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
