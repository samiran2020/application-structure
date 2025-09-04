/* eslint-disable react-native/no-inline-styles */
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
  TouchableOpacity,
  Image,
  FlatList,
  Animated,
  Linking,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import {Colors} from '../../utils/colors';
import {FontsPrimery, FontsSecondary} from '../../constants';
import {Size} from '../../utils/fontSize';
import LinearGradient from 'react-native-linear-gradient';

import {WebView} from 'react-native-webview';
import {useBackground} from '../../layout/background-context';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppStackParamList} from '../../utils/types';
import {Item} from '../../components/home/item';
import {AboutImage} from '../../components/home/about-item';
import {Publication} from '../../components/home/publication-item';
import {About, Books, DATA, webBaseUrl} from '../../utils/constant';
import FileDownloader from '../../components/home/download-pdf';

type NavigationProp = NativeStackNavigationProp<AppStackParamList, 'Home'>;

type Props = {
  navigation: NavigationProp;
  route: any;
};

const Home = ({navigation}: Props) => {
  const {height} = useWindowDimensions();
  const {setBgColor} = useBackground();
  const scrollY = useRef(new Animated.Value(0)).current;
  scrollY.addListener(({value}) => {
    setBgColor(value > 50 ? '#000' : 'transparent');
  });

  useEffect(() => {
    setBgColor('transparent');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRouting = (link: string) => {
    const url = `${webBaseUrl}/${link}`;
    Linking.openURL(url).catch(err =>
      console.error('Failed to open URL:', err),
    );
  };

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
          <View style={[styles.banner, {height}]}>
            <View style={styles.bannerCaption}>
              <Text style={styles.bannerPrimaryText}>
                Netaji Subhas Chandra Bose
              </Text>
              {/* <Text style={styles.bannerSecondaryText}>
                The Greatest Indian Freedom Fighter !!
              </Text> */}
              <FileDownloader />
            </View>
            <Image
              source={require('../../assets/images/banner.jpg')}
              style={[styles.image, {height}]}
            />
          </View>

          <View style={styles.aboutSection}>
            <FlatList
              data={About}
              renderItem={({item}) => <AboutImage image={item.image} />}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
            <View style={{paddingHorizontal: 20, marginTop: 25}}>
              <Text style={styles.headingText}>Netaji</Text>
              <Text style={styles.paragraph}>
                In the history of India's struggle for freedom, one man stands
                out in all distinctiveness and a class by himself. In physique
                and mental constitution, in manner and life style, in ideology
                and in action packed with drama and daring unmatched in
                contemporary annals, Subhas Chandra Bose is in his total
                personality a unique phenomenon of twentieth century India.
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('NetajiScreen')}
                style={[styles.linkButton, {marginTop: 15}]}>
                <View style={[styles.buttonArrow, {marginLeft: 0}]}>
                  <Feather name="arrow-right" size={15} color={Colors.white} />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.linkSection}>
            <FlatList
              data={DATA}
              renderItem={({item}) => (
                <Item
                  title={item.title}
                  icon={item.icon}
                  link={item?.link}
                  isWithInApp={item?.isWithInApp}
                  navigation={navigation}
                />
              )}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          </View>

          <View
            style={{
              paddingHorizontal: 0,
              paddingVertical: 30,
              borderBlockColor: 'rgba(255,255,255,0.1)',
              borderBottomWidth: 1,
            }}>
            <View
              style={{
                display: 'flex',
                paddingHorizontal: 20,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 20,
              }}>
              <Text style={[styles.headingText, {padding: 0}]}>Gallery</Text>
              <TouchableOpacity
                onPress={() => handleRouting('gallery')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.sm,
                    fontFamily: FontsPrimery.regular,
                    marginRight: 8,
                  }}>
                  View More
                </Text>
                <View style={[styles.buttonArrow, {marginLeft: 0}]}>
                  <Feather name="arrow-right" size={15} color={Colors.white} />
                </View>
              </TouchableOpacity>
            </View>
            <View style={styles.galleryBody}>
              <TouchableOpacity
                onPress={console.clear}
                style={styles.galleryImageBox}>
                <Image
                  source={require('../../assets/images/gallery-image.png')}
                  style={[styles.galleryImage]}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.publications}>
            <Text
              style={[
                styles.headingText,
                {width: '100%', textAlign: 'center'},
              ]}>
              All publications
            </Text>
            <FlatList
              data={Books}
              renderItem={({item}) => (
                <Publication title={item.title} book={item.book} />
              )}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
            <TouchableOpacity
              onPress={() => handleRouting('publication')}
              style={[
                styles.CmnButton,
                {maxWidth: 180, marginHorizontal: 'auto'},
              ]}>
              <Text style={styles.cmnbuttonText}>Buy Online Books</Text>
              <View style={[styles.buttonArrow, {marginLeft: 0}]}>
                <Feather name="arrow-right" size={15} color={Colors.white} />
              </View>
            </TouchableOpacity>
          </View>

          <View
            style={{
              paddingHorizontal: 20,
              marginTop: 25,
              backgroundColor: Colors.black,
              paddingVertical: 30,
            }}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={[styles.headingText, {padding: 0}]}>
                Virtual tour
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('VirtualTour')}
                style={[styles.linkButton, {marginTop: 0}]}>
                <Text
                  style={{
                    color: Colors.yellow,
                    fontSize: Size.sm,
                    fontFamily: FontsPrimery.regular,
                    marginRight: 8,
                  }}>
                  View More
                </Text>
                <View style={[styles.buttonArrow, {marginLeft: 0}]}>
                  <Feather name="arrow-right" size={15} color={Colors.white} />
                </View>
              </TouchableOpacity>
            </View>
            <WebView
              source={{
                uri: 'https://momento360.com/e/u/7b67e4432d624ebc85403103563d1b5c?utm_campaign=embed&utm_source=other&heading=0&pitch=0&field-of-view=100&size=medium&display-plan=true ',
              }}
              style={styles.webview}
            />
            <Text
              style={[styles.headingText, {fontSize: Size.md, marginTop: 15}]}>
              Netaji's Bedroom
            </Text>
          </View>

          <View style={styles.museum}>
            <Text
              style={[
                styles.headingText,
                {width: '100%', textAlign: 'center'},
              ]}>
              Netaji museum
            </Text>
            <View style={styles.museumImage}>
              <Image
                source={require('../../assets/images/museum.jpg')}
                style={styles.imageMuseum}
              />
            </View>
            <TouchableOpacity
              style={styles.CmnButton}
              onPress={() => navigation.navigate('BuyticketScreen')}>
              <Text style={styles.cmnbuttonText}>Buy Museum Tickets</Text>
              <View style={[styles.buttonArrow, {marginLeft: 0}]}>
                <Feather name="arrow-right" size={15} color={Colors.white} />
              </View>
            </TouchableOpacity>
          </View>
        </Animated.ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    position: 'relative',
  },
  linearGradient: {
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 5,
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
  CmnButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Colors.yellow,
    padding: 8,
    borderRadius: 5,
    marginTop: 20,
  },
  cmnbuttonText: {
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
    fontSize: Size.sm,
  },
  // banner section css
  banner: {
    backgroundColor: Colors.black,
    width: '100%',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 60,
  },
  bannerCaption: {
    width: '100%',
    position: 'relative',
    zIndex: 1,
    paddingHorizontal: 20,
  },
  linkButton: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.yellow,
    fontSize: Size.xs,
    fontFamily: FontsPrimery.regular,
    letterSpacing: 1,
  },
  buttonArrow: {
    width: 30,
    height: 30,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255, 255, 0.3)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  image: {
    objectFit: 'cover',
    width: '100%',
    position: 'absolute',
    top: 0,
    zIndex: 0,
  },
  bannerPrimaryText: {
    fontSize: Size.Xl,
    color: Colors.white,
    marginBottom: 10,
    fontFamily: FontsPrimery.regular,
    letterSpacing: 1,
  },
  bannerSecondaryText: {
    fontSize: Size.md,
    color: Colors.white,
    fontFamily: FontsPrimery.regular,
  },
  // about section css
  aboutSection: {paddingVertical: 50},
  // gallerysection css
  galleryBody: {
    display: 'flex',
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  galleryImageBox: {width: '100%', height: 205},
  galleryImage: {objectFit: 'cover', width: '100%', height: '100%'},
  // link section css
  linkSection: {
    paddingHorizontal: 10,
    paddingVertical: 50,
    backgroundColor: Colors.black,
  },
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderColor: Colors.yellow,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkIcon: {width: 40, height: 40, objectFit: 'cover'},
  // All publications section css
  publications: {paddingVertical: 30},
  webview: {
    width: '100%',
    height: 225,
  },
  // museum section css
  museum: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  museumImage: {
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 192,
    width: '100%',
    marginTop: 10,
    borderRadius: 6,
    overflow: 'hidden',
  },
  imageMuseum: {
    objectFit: 'cover',
    width: '100%',
    height: '100%',
  },
});
