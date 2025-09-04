/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {AppStackParamList} from '../../utils/types';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import {Colors} from '../../utils/colors';
import LoginScreen from '../AuthScreen/LoginScreen';
import SignupScreen from '../AuthScreen/SignupScreen';
import HomeScreen from '../HomeScreen/HomeScreen';
import Home from '../HomeScreen/Home';
import ContactScreen from '../ContactScreen/ContactScreen';
import {
  DrawerLayoutAndroid,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useRef} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import {Size} from '../../utils/fontSize';
import {windowWidth} from '../../utils/utils';
import {FontsPrimery} from '../../constants';
import {useNavigation} from '@react-navigation/native';
import VirtualTour from '../VirtualTourScreen/VirtualTour';
import NewsScreen from '../NewsScreen/NewsScreen';
import NrbScreen from '../NrbScreen/NrbScreen';
import NrbArchive from '../NrbarchiveScreen/NrbArchive';
import {useBackground} from '../../layout/background-context';
import NetajiScreen from '../Netaji/NetajiScreen';
import NetajiBedroomScreen from '../VirtualTourScreen/NetajiBedroomScreen';
import SaratboseroomScreen from '../VirtualTourScreen/SaratboseroomScreen';
import NetajisstudyRoomScreen from '../VirtualTourScreen/NetajisstudyRoomScreen';
import CentralGalleryScreen from '../VirtualTourScreen/CentralGalleryScreen';
import EuroperoomScreen from '../VirtualTourScreen/EuroperoomScreen';
import AsiaRoomScreen from '../VirtualTourScreen/AsiaRoomScreen';
import BuyticketScreen from '../BuyticketScreen/BuyticketScreen';
import DonationScreen from '../DonationScreen/DonationScreen';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator<AppStackParamList>();
type NavigationProp = NativeStackNavigationProp<AppStackParamList>;
function DrawerContent({
  drawer,
}: {
  drawer: React.RefObject<DrawerLayoutAndroid>;
}) {
  const navigation = useNavigation<NavigationProp>();
  return (
    <View style={[styles.navigationContainer]}>
      <TouchableOpacity
        onPress={() => drawer.current?.closeDrawer()}
        style={[
          styles.toggelbutton,
          {width: 50, height: 50, position: 'absolute', top: 10, right: 0},
        ]}>
        <Feather name="x-circle" size={Size.md} />
      </TouchableOpacity>
      <View style={{display: 'flex', flexDirection: 'column', gap: 6}}>
        <TouchableOpacity
          style={{
            borderBottomColor: '#EEEEEE',
            borderBottomWidth: 1,
            paddingHorizontal: 20,
          }}
          onPress={() => {
            navigation.navigate('Home');
            drawer.current?.closeDrawer();
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}>
            Home
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderBottomColor: '#EEEEEE',
            borderBottomWidth: 1,
            paddingHorizontal: 20,
          }}
          onPress={() => {
            navigation.navigate('NetajiScreen');
            drawer.current?.closeDrawer();
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}>
            Netaji
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderBottomColor: '#EEEEEE',
            borderBottomWidth: 1,
            paddingHorizontal: 20,
          }}
          onPress={() => {
            navigation.navigate('NrbScreen');
            drawer.current?.closeDrawer();
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}>
            NRB
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderBottomColor: '#EEEEEE',
            borderBottomWidth: 1,
            paddingHorizontal: 20,
          }}
          onPress={() => {
            navigation.navigate('NewsScreen');
            drawer.current?.closeDrawer();
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}>
            News & Event
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderBottomColor: '#EEEEEE',
            borderBottomWidth: 1,
            paddingHorizontal: 20,
          }}
          onPress={() => {
            navigation.navigate('VirtualTour');
            drawer.current?.closeDrawer();
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}>
            Virtual Tour
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderBottomColor: '#EEEEEE',
            borderBottomWidth: 1,
            paddingHorizontal: 20,
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}
            onPress={() => {
              navigation.navigate('NrbArchive');
              drawer.current?.closeDrawer();
            }}>
            NRB Archives
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{paddingHorizontal: 20}}
          onPress={() => {
            navigation.navigate('BuyticketScreen');
            drawer.current?.closeDrawer();
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}>
            Museum Ticket
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderBottomColor: '#EEEEEE',
            borderBottomWidth: 1,
            paddingHorizontal: 20,
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}
            onPress={() => {
              navigation.navigate('DonationScreen');
              drawer.current?.closeDrawer();
            }}>
            Donation
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{paddingHorizontal: 20}}
          onPress={() => {
            navigation.navigate('ContactScreen');
            drawer.current?.closeDrawer();
          }}>
          <Text
            style={{
              fontSize: Size.md,
              color: Colors.black,
              fontFamily: FontsPrimery.regular,
              marginBottom: 15,
            }}>
            Contacts
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const MainScreen = () => {
  const drawer = useRef<DrawerLayoutAndroid>(null);
  const {bgColor} = useBackground();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  return (
    <DrawerLayoutAndroid
      ref={drawer}
      drawerWidth={300}
      drawerPosition="left"
      renderNavigationView={() => <DrawerContent drawer={drawer} />}>
      <View
        style={[
          styles.menuButton,
          {backgroundColor: bgColor, paddingTop: insets.top + 10},
        ]}>
        <View style={styles.toggelbutton}>
          <TouchableOpacity onPress={() => drawer.current?.openDrawer()}>
            <Image
              // source={require('././src/assets/images/align-left.png')}
              source={require('../../assets/images/align-left.png')}
              style={styles.imageIcon}
            />
          </TouchableOpacity>
          <Text style={styles.logoText}>Netaji Research Bureau</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('DonationScreen')}
          style={[
            styles.toggelbutton,
            {
              backgroundColor: Colors.yellow,
              paddingHorizontal: 5,
              borderRadius: 4,
              height: 28,
            },
          ]}>
          <Text style={styles.donationtext}>Donation</Text>
          {/* <Image source={require('./src/assets/images/solidarity.png')} style={ styles.donationIcon}/> */}
        </TouchableOpacity>
      </View>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SignupScreen"
          component={SignupScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ContactScreen"
          component={ContactScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="VirtualTour"
          component={VirtualTour}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="NrbScreen"
          component={NrbScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="NewsScreen"
          component={NewsScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="NrbArchive"
          component={NrbArchive}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="NetajiScreen"
          component={NetajiScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="NetajiBedroomScreen"
          component={NetajiBedroomScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SaratboseroomScreen"
          component={SaratboseroomScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="NetajisstudyRoomScreen"
          component={NetajisstudyRoomScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CentralGalleryScreen"
          component={CentralGalleryScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="EuroperoomScreen"
          component={EuroperoomScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="AsiaRoomScreen"
          component={AsiaRoomScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="BuyticketScreen"
          component={BuyticketScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="DonationScreen"
          component={DonationScreen}
          options={{headerShown: false}}
        />

        {/* <Stack.Screen
          name="PastOrder"
          component={PastOrder}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="OngoingOrder"
          component={OngoingOrder}
          options={{headerShown: false}}
        /> */}
      </Stack.Navigator>
    </DrawerLayoutAndroid>
  );
};

const styles = StyleSheet.create({
  menuButton: {
    position: 'absolute',
    top: 0,
    zIndex: 1,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: windowWidth,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  toggelbutton: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navigationContainer: {
    paddingTop: 60,
  },
  paragraph: {
    padding: 16,
    fontSize: 15,
    textAlign: 'center',
  },
  imageIcon: {
    width: 30,
    height: 30,
  },
  donationtext: {
    color: Colors.white,
    fontSize: Size.xs,
    fontFamily: FontsPrimery.regular,
    marginRight: 3,
    height: 28,
    lineHeight: 28,
    position: 'relative',
    top: -2,
    textAlign: 'center',
  },
  donationIcon: {
    width: 15,
    height: 15,
  },
  logoText: {
    color: Colors.white,
    fontSize: Size.xs,
    fontFamily: FontsPrimery.regular,
    letterSpacing: 1,
    marginLeft: 10,
  },
});

export default MainScreen;
