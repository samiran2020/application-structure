/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {
  Image,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {Colors} from '../../utils/colors';
import LinearGradient from 'react-native-linear-gradient';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import WebView from 'react-native-webview';
import {windowHeight} from '../../utils/utils';

const Tab = createMaterialTopTabNavigator();

const History = () => {
  const {height} = useWindowDimensions();
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <LinearGradient
      colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}
      style={{height: windowHeight}}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            style={{backgroundColor: 'transparent'}}
          />
        }>
        <View style={{padding: 20}}>
          <Text style={[styles.headingText, {marginBottom: 8, marginTop: 15}]}>
            Netaji's Study Room
          </Text>
          <WebView
            source={{
              uri: 'https://momento360.com/e/u/90ce5b94a82140eba13718b5a74e7274?utm_campaign=embed&utm_source=other&utm_medium=other&heading=0&pitch=0&field-of-view=75',
            }}
            style={styles.webview}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};
const Aims = () => {
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <LinearGradient
      colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}
      style={{height: windowHeight}}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            style={{backgroundColor: 'transparent'}}
          />
        }>
        <View style={{padding: 20}}>
          <Text style={[styles.headingText, {marginBottom: 8, marginTop: 15}]}>
            Netaji's Study Room
          </Text>
          <WebView
            source={{
              uri: 'https://momento360.com/e/u/074637b6c6124433b62851a34755d332?utm_campaign=embed&utm_source=other&utm_medium=other&heading=0&pitch=0&field-of-view=75',
            }}
            style={styles.webview}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};
const Museum = () => {
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <LinearGradient
      colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}
      style={{height: windowHeight}}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            style={{backgroundColor: 'transparent'}}
          />
        }>
        <View style={{padding: 20}}>
          <Text style={[styles.headingText, {marginBottom: 8, marginTop: 15}]}>
            Netaji's Study Room
          </Text>
          <WebView
            source={{
              uri: 'https://momento360.com/e/u/4beccbb479a14447a0620e5c7cf7c9cb?utm_campaign=embed&utm_source=other&utm_medium=other&heading=0&pitch=0&field-of-view=75',
            }}
            style={styles.webview}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};
function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Early Life"
      screenOptions={{
        tabBarAndroidRipple: {borderless: false},
        tabBarLabelStyle: {
          fontSize: Size.sm,
          fontFamily: FontsPrimery.medium,
          textTransform: 'none',
          display: 'none',
        },
        tabBarActiveTintColor: Colors.yellow,
        tabBarInactiveTintColor: Colors.white,
        tabBarIndicatorStyle: {backgroundColor: Colors.yellow},
        tabBarItemStyle: {
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(255,255,255,0.2)',
        },
        tabBarStyle: {
          shadowRadius: 0,
          shadowColor: 'transparent',
          backgroundColor: 'transparent',
        },
      }}>
      <Tab.Screen
        name="Early Life"
        options={{
          tabBarIcon: () => {
            return (
              <View
                style={{
                  width: 100,
                  height: 80,
                  backgroundColor: Colors.white,
                  borderRadius: 4,
                  overflow: 'hidden',
                }}>
                <Image
                  source={require('../../assets/images/ns-room-1.jpg')}
                  style={{width: '100%', height: '100%', objectFit: 'cover'}}
                />
              </View>
            );
          },
        }}
        component={History}
      />

      <Tab.Screen
        name="Leader of Congress"
        options={{
          tabBarIcon: () => {
            return (
              <View
                style={{
                  width: 100,
                  height: 80,
                  backgroundColor: Colors.white,
                  borderRadius: 4,
                  overflow: 'hidden',
                }}>
                <Image
                  source={require('../../assets/images/ns-room-2.jpg')}
                  style={{width: '100%', height: '100%', objectFit: 'cover'}}
                />
              </View>
            );
          },
        }}
        component={Aims}
      />
      <Tab.Screen
        name="Leader of the INA"
        options={{
          tabBarIcon: () => {
            return (
              <View
                style={{
                  width: 100,
                  height: 80,
                  backgroundColor: Colors.white,
                  borderRadius: 4,
                  overflow: 'hidden',
                }}>
                <Image
                  source={require('../../assets/images/ns-room-3.jpg')}
                  style={{width: '100%', height: '100%', objectFit: 'cover'}}
                />
              </View>
            );
          },
        }}
        component={Museum}
      />
    </Tab.Navigator>
  );
}

const NetajisstudyRoomScreen = () => {
  return (
    <SafeAreaView style={[styles.container]}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="light-content"
      />

      <View style={{flex: 1, paddingTop: 70}}>
        <Tabs />
      </View>
    </SafeAreaView>
  );
};

export default NetajisstudyRoomScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    position: 'relative',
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
  abouImageBox: {width: '100%', height: 320},
  aboutImage: {objectFit: 'cover', width: '100%', height: '100%'},
  webview: {
    width: '100%',
    height: windowHeight - 250,
    marginVertical: 5,
  },
});
