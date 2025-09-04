/* eslint-disable react-native/no-inline-styles */
import {
  Animated,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../utils/colors';
import {Size} from '../../utils/fontSize';
import {FontsPrimery, FontsSecondary} from '../../constants';
import WebView from 'react-native-webview';
import {useBackground} from '../../layout/background-context';
import {RefreshControl} from 'react-native';

import {TouchableOpacity} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppStackParamList} from '../../utils/types';

type NavigationProp = NativeStackNavigationProp<AppStackParamList, 'Home'>;

type Props = {
  navigation: NavigationProp;
  route: any;
};
const VirtualTour = ({navigation}: Props) => {
  const {setBgColor} = useBackground();
  const scrollY = useRef(new Animated.Value(0)).current;
  scrollY.addListener(({value}) => {
    setBgColor(value > 50 ? '#000' : 'transparent');
  });

  useEffect(() => {
    setBgColor('transparent');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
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
          contentContainerStyle={{flexGrow: 1}}
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {y: scrollY}}}],
            {useNativeDriver: false},
          )}
          scrollEventThrottle={16}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              style={{backgroundColor: 'transparent'}}
            />
          }>
          <View
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              flexDirection: 'row',
              paddingHorizontal: 20,
              paddingTop: 100,
              paddingBottom: 90,
            }}>
            <View style={{width: '48%'}}>
              <Text
                style={[styles.headingText, {marginBottom: 5, fontSize: 18}]}>
                Netaji's Bedroom
              </Text>
              <WebView
                source={{
                  uri: 'https://momento360.com/e/u/7b67e4432d624ebc85403103563d1b5c?utm_campaign=embed&utm_source=other&heading=0&pitch=0&field-of-view=100&size=medium&display-plan=true ',
                }}
                style={styles.webview}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('NetajiBedroomScreen')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.xs,
                    fontFamily: FontsSecondary.regular,
                    marginRight: 8,
                    backgroundColor: Colors.black,
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    letterSpacing: 1,
                    borderRadius: 5,
                    lineHeight: 20,
                  }}>
                  View More
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{width: '48%'}}>
              <Text
                style={[styles.headingText, {marginBottom: 5, fontSize: 18}]}>
                Sarat Bose Room
              </Text>
              <WebView
                source={{
                  uri: 'https://momento360.com/e/u/9aad945dc6e74903838e7c53a05e855f?utm_campaign=embed&utm_source=other&utm_medium=other&heading=0&pitch=0&field-of-view=75',
                }}
                style={styles.webview}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('SaratboseroomScreen')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.xs,
                    fontFamily: FontsSecondary.regular,
                    marginRight: 8,
                    backgroundColor: Colors.black,
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    letterSpacing: 1,
                    borderRadius: 5,
                    lineHeight: 20,
                  }}>
                  View More
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{width: '48%', marginTop: 10}}>
              <Text
                style={[styles.headingText, {marginBottom: 5, fontSize: 18}]}>
                Netaji's Study Room
              </Text>
              <WebView
                source={{
                  uri: 'https://momento360.com/e/u/90ce5b94a82140eba13718b5a74e7274?utm_campaign=embed&utm_source=other&utm_medium=other&heading=0&pitch=0&field-of-view=75',
                }}
                style={styles.webview}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('NetajisstudyRoomScreen')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.xs,
                    fontFamily: FontsSecondary.regular,
                    marginRight: 8,
                    backgroundColor: Colors.black,
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    letterSpacing: 1,
                    borderRadius: 5,
                    lineHeight: 20,
                  }}>
                  View More
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{width: '48%', marginTop: 10}}>
              <Text
                style={[styles.headingText, {marginBottom: 5, fontSize: 18}]}>
                Central Gallery
              </Text>
              <WebView
                source={{
                  uri: 'https://momento360.com/e/u/31bb4f192e5841059de27a4d8c1fc973?utm_campaign=embed&utm_source=other&utm_medium=other&heading=-23.136138475493773&pitch=-5.519392784697721&field-of-view=100',
                }}
                style={styles.webview}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('CentralGalleryScreen')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.xs,
                    fontFamily: FontsSecondary.regular,
                    marginRight: 8,
                    backgroundColor: Colors.black,
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    letterSpacing: 1,
                    borderRadius: 5,
                    lineHeight: 20,
                  }}>
                  View More
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{width: '48%', marginTop: 10}}>
              <Text
                style={[styles.headingText, {marginBottom: 5, fontSize: 18}]}>
                Europe Room
              </Text>
              <WebView
                source={{
                  uri: 'https://momento360.com/e/u/e50df781917444b28b3d75745bf06275?utm_campaign=embed&utm_source=other&utm_medium=other&heading=0&pitch=0&field-of-view=100',
                }}
                style={styles.webview}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('EuroperoomScreen')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.xs,
                    fontFamily: FontsSecondary.regular,
                    marginRight: 8,
                    backgroundColor: Colors.black,
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    letterSpacing: 1,
                    borderRadius: 5,
                    lineHeight: 20,
                  }}>
                  View More
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{width: '48%', marginTop: 10}}>
              <Text
                style={[styles.headingText, {marginBottom: 5, fontSize: 18}]}>
                Asia Room
              </Text>
              <WebView
                source={{
                  uri: 'https://momento360.com/e/u/63cc487ddb934273b0fdcc7fd1a22b4b?utm_campaign=embed&utm_source=other&utm_medium=other&heading=0&pitch=0&field-of-view=75',
                }}
                style={styles.webview}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('AsiaRoomScreen')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.xs,
                    fontFamily: FontsSecondary.regular,
                    marginRight: 8,
                    backgroundColor: Colors.black,
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    letterSpacing: 1,
                    borderRadius: 5,
                    lineHeight: 20,
                  }}>
                  View More
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default VirtualTour;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    position: 'relative',
  },
  contactFormBody: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    paddingTop: 80,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: 'rgba(255,255,255,0.2)',
    borderBottomWidth: 1,
    paddingBottom: 20,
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

  dropdownButtonStyle: {
    width: 180,
    height: 45,
    backgroundColor: 'transparent',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: Size.sm,
    color: Colors.white,
    textTransform: 'capitalize',
  },
  dropdownButtonArrowStyle: {
    fontSize: Size.xs,
    color: Colors.white,
  },
  dropdownButtonIconStyle: {
    fontSize: Size.sm,
    marginRight: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: '#E9ECEF',
    borderRadius: 8,
    marginTop: 0,
    top: -30,
  },
  dropdownItemStyle: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: Size.sm,
    fontWeight: '500',
    color: Colors.black,
  },
  dropdownItemIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
  abouImageBox: {width: '100%', marginTop: 15, height: 491, marginBottom: 15},
  aboutImage: {
    objectFit: 'cover',
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  webview: {
    width: '100%',
    height: 150,
    marginVertical: 5,
  },
  linkButton: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'center',
  },
});
