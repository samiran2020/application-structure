/* eslint-disable react-native/no-inline-styles */
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  Dimensions,
  View,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Colors} from '../../utils/colors';
import {Size} from '../../utils/fontSize';
import {FontsPrimery, FontsSecondary} from '../../constants';
import LinearGradient from 'react-native-linear-gradient';
import SelectDropdown from 'react-native-select-dropdown';
import Feather from 'react-native-vector-icons/Feather';
import {
  useGetPastEventListQuery,
  useGetUpcomingEventListQuery,
} from '../../features/eventApi/eventApi';
import PastEvent from '../../components/news&events/pastEvent';
import LoadingScreen from '../../components/ui/LoadingScreen';
import {windowHeight} from '../../utils/utils';

const {width} = Dimensions.get('window');
const eventTypes = [{title: 'Upcoming Events'}, {title: 'Past Events'}];

const NewsScreen = () => {
  const [selectedEventType, setSelectedEventType] = useState('Upcoming Events');
  const {data: pastData, isFetching: isFetchingPast} =
    useGetPastEventListQuery();
  const {data: upcomingData, isFetching: isFetchingUpcoming} =
    useGetUpcomingEventListQuery();

  // Determine default active tab
  useEffect(() => {
    if (upcomingData && upcomingData?.count > 0) {
      setSelectedEventType('Upcoming Events');
    } else {
      setSelectedEventType('Past Events');
    }
  }, [upcomingData]);

  return (
    <SafeAreaView style={[styles.container]}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="light-content"
      />
      <LinearGradient colors={['rgb(33, 31, 31)', 'rgb(88, 72, 43)']}>
        <View style={styles.contactFormBody}>
          <Text
            style={[styles.headingText, {marginBottom: 8, fontSize: Size.md}]}>
            News & Events
          </Text>
          <SelectDropdown
            data={eventTypes}
            onSelect={selectedItem => {
              setSelectedEventType(selectedItem.title);
            }}
            defaultValue={eventTypes.find(
              item => item.title === selectedEventType,
            )}
            renderButton={(selectedItem, isOpened) => (
              <View style={styles.dropdownButtonStyle}>
                <Text style={styles.dropdownButtonTxtStyle}>
                  {(selectedItem && selectedItem.title) || 'Select Event'}
                </Text>
                <Feather
                  name={isOpened ? 'chevron-up' : 'chevron-down'}
                  style={styles.dropdownButtonArrowStyle}
                />
              </View>
            )}
            renderItem={(item, index, isSelected) => (
              <View
                style={{
                  ...styles.dropdownItemStyle,
                  ...(isSelected && {backgroundColor: Colors.yellow}),
                }}>
                <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
              </View>
            )}
            showsVerticalScrollIndicator={false}
            dropdownStyle={styles.dropdownMenuStyle}
          />
        </View>

        {selectedEventType === 'Upcoming Events' ? (
          <View
            style={{
              paddingVertical: 15,
              paddingBottom: 420,
              minHeight: windowHeight,
            }}>
            <Text
              style={[
                styles.headingText,
                {marginBottom: 8, paddingHorizontal: 25},
              ]}>
              Upcoming Events
            </Text>
            {isFetchingUpcoming ? (
              <LoadingScreen />
            ) : (
              <FlatList
                data={upcomingData?.upcomingEvents}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => <PastEvent item={item} />}
                contentContainerStyle={{
                  paddingHorizontal: 20,
                  paddingVertical: 15,
                }}
                ListEmptyComponent={
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: windowHeight * 0.5,
                    }}>
                    <Text
                      style={{
                        color: '#999',
                        fontSize: 16,
                      }}>
                      No upcoming events found.
                    </Text>
                  </View>
                }
              />
            )}
          </View>
        ) : (
          <View
            style={{
              paddingVertical: 15,
              paddingBottom: 420,
              minHeight: windowHeight,
            }}>
            <Text
              style={[
                styles.headingText,
                {marginBottom: 8, paddingHorizontal: 25},
              ]}>
              Past Events
            </Text>
            {isFetchingPast ? (
              <LoadingScreen />
            ) : (
              <FlatList
                data={pastData?.pastEvents}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => <PastEvent item={item} />}
                contentContainerStyle={{
                  paddingHorizontal: 20,
                  paddingVertical: 15,
                }}
                ListEmptyComponent={
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: windowHeight * 0.5,
                    }}>
                    <Text
                      style={{
                        textAlign: 'center',
                        color: '#999',
                        fontSize: 16,
                      }}>
                      No past events found.
                    </Text>
                  </View>
                }
              />
            )}
          </View>
        )}
      </LinearGradient>
    </SafeAreaView>
  );
};

export default NewsScreen;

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
  image: {
    width: width,
  },
});
