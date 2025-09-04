/* eslint-disable react-native/no-inline-styles */
import {
  Animated,
  FlatList,
  Image,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet} from 'react-native';
import {Colors} from '../../utils/colors';
import {Size} from '../../utils/fontSize';
import {FontsPrimery, FontsSecondary} from '../../constants';
import LinearGradient from 'react-native-linear-gradient';
import AudioPlayer from './audioPlayer';
import {useBackground} from '../../layout/background-context';
import YoutubePlayer from 'react-native-youtube-iframe';

const archivesAudioList = [
  {
    audioTitle: 'Speech of Khan Abdul Ghaffar Khan on December 1969',
    audioFile: require('../../assets/musics/archives-audio-1.mp3'),
    index: 1,
  },
  {
    audioTitle: 'Message from Bangabandhu Mujibur Rehman on 23rd January 1972',
    audioFile: require('../../assets/musics/archives-audio-2.mp3'),
    index: 2,
  },
  {
    audioTitle: 'Speech of Sisir Kumar Bose on 23 January 1972',
    audioFile: require('../../assets/musics/archives-audio-3.mp3'),
    index: 3,
  },
  {
    audioTitle: 'Song by Dilip Kumar Roy on Bangabandhu on 23 January 1972',
    audioFile: require('../../assets/musics/archives-audio-4.mp3'),
    index: 4,
  },
];

const NrbArchive = () => {
  const [refreshing, setRefreshing] = React.useState(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const {setBgColor} = useBackground();
  const scrollY = useRef(new Animated.Value(0)).current;
  scrollY.addListener(({value}) => {
    setBgColor(value > 50 ? '#000' : 'transparent');
  });

  useEffect(() => {
    setBgColor('transparent');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      <LinearGradient
        colors={['rgb(33, 31, 31)', 'rgb(88, 72,43)']}
        style={{paddingTop: 60}}>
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
          <View style={styles.videoSection}>
            <Text
              style={[styles.headingText, {marginBottom: 8, marginTop: 15, textTransform:'none'}]}>
              NRB Archives
            </Text>
            <YoutubePlayer
              webViewStyle={styles.webview}
              height={250}
              play={false}
              videoId={'7aLDQSqv5ng?si=7NB52tTeJ1miCWS2'}
            />
            <Text style={[styles.paragraph, {marginTop: 5}]}>
              Janina Bondhu Tomay | Tapiter Muktibrate | Live Recording | Dilip
              Kumar Roy | Netaji Subhas Chandra Bose
            </Text>
          </View>
          <View style={styles.AudioSection}>
            <FlatList
              data={archivesAudioList}
              scrollEnabled={false}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <AudioPlayer
                  audioTitle={item.audioTitle}
                  audioFile={item.audioFile}
                  index={index}
                  currentIndex={currentIndex}
                  setCurrentIndex={setCurrentIndex}
                />
              )}
            />
          </View>
          <View style={styles.CardSection}>
            <View style={styles.Card}>
              <View style={styles.abouImageBox}>
                <Image
                  source={require('../../assets/images/nrb-archibe-1.png')}
                  style={styles.aboutImage}
                />
              </View>
              <Text style={[styles.paragraph, {color: Colors.black}]}>
                Bangabandhu Sheikh Mujibur Rahman Sisir Kumar Bose in Dhaka in
                January 17,1972
              </Text>
            </View>
            <View style={styles.Card}>
              <View style={styles.abouImageBox}>
                <Image
                  source={require('../../assets/images/nrb-archibe-2.png')}
                  style={styles.aboutImage}
                />
              </View>
              <Text style={[styles.paragraph, {color: Colors.black}]}>
                Phani Bhushan Majumder Bangabandhu Sheikh Mujibur Rahman Sisir
                Kumar Bose in Dhaka January 17, 1972
              </Text>
            </View>
            <View style={styles.Card}>
              <View style={styles.abouImageBox}>
                <Image
                  source={require('../../assets/images/nrb-archibe-3.png')}
                  style={styles.aboutImage}
                />
              </View>
              <Text style={[styles.paragraph, {color: Colors.black}]}>
                Sheikh Hasina presents Friends of Liberation War Honour for Dr.
                Sisir Kumar Bose to Professor Krishna Bose on October 20, 2012
              </Text>
            </View>
          </View>
          <View style={styles.ImageSection}>
            <View style={[styles.abouImageBox, {height: 450}]}>
              <Image
                source={require('../../assets/images/Chapter1.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter2.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter3.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter4.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter5.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter6.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter7.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter8.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter9.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
            <View
              style={[styles.abouImageBox, {height: 450, marginBottom: 10}]}>
              <Image
                source={require('../../assets/images/Chapter10.jpg')}
                style={[styles.aboutImage, {objectFit: 'fill'}]}
              />
            </View>
          </View>
        </Animated.ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default NrbArchive;
const styles = StyleSheet.create({
  container: {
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
  abouImageBox: {width: '100%', height: 250, marginBottom: 10},
  aboutImage: {
    objectFit: 'contain',
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  // image: {
  //   width: width,
  // },
  webview: {
    width: '100%',
    height: 250,
    marginVertical: 5,
  },
  videoSection: {paddingHorizontal: 20, paddingTop: 20},
  AudioSection: {paddingHorizontal: 20, paddingVertical: 20},
  CardSection: {paddingHorizontal: 20, paddingBottom: 10},
  Card: {
    padding: 15,
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginBottom: 15,
  },
  ImageSection: {
    paddingHorizontal: 20,
  },
});
