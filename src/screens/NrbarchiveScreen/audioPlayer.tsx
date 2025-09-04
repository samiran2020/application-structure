/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable curly */
import React, {useState, useRef, useEffect} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Sound from 'react-native-sound';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Slider from '@react-native-community/slider';

const AudioPlayer = ({
  audioTitle,
  audioFile,
  index,
  currentIndex,
  setCurrentIndex,
}: any) => {
  const [currentSound, setCurrentSound] = useState<Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const positionInterval = useRef<NodeJS.Timeout | null>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const playPauseSound = () => {
    if (currentSound) {
      if (isPlaying) {
        currentSound.pause();
        setIsPlaying(false);
      } else {
        currentSound.play(() => {
          currentSound.release();
          setCurrentSound(null);
          setIsPlaying(false);
          setCurrentPosition(0);
          setCurrentIndex(null);
          if (positionInterval.current) clearInterval(positionInterval.current);
        });
        setIsPlaying(true);
      }
    } else {
      const sound = new Sound(audioFile, error => {
        if (error) {
          console.log('Error loading sound:', error);
          return;
        }
        setDuration(sound.getDuration());
        sound.play(() => {
          sound.release();
          setCurrentSound(null);
          setIsPlaying(false);
          setCurrentPosition(0);
          setCurrentIndex(null);
          if (positionInterval.current) clearInterval(positionInterval.current);
        });

        setCurrentSound(sound);
        setIsPlaying(true);
        setCurrentIndex(index);

        // Track playback position
        positionInterval.current = setInterval(() => {
          sound.getCurrentTime(seconds => {
            setCurrentPosition(seconds);
          });
        }, 1000);
      });
    }
  };

  useEffect(() => {
    return () => {
      if (positionInterval.current) clearInterval(positionInterval.current);
      if (currentSound) {
        currentSound.release();
      }
    };
  }, []);

  return (
    <View style={styles.audioContainer}>
      <Text style={{fontSize: 16, fontWeight: 'bold', color: '#333'}}>
        {audioTitle}
      </Text>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <TouchableOpacity onPress={playPauseSound}>
          <AntDesign
            name={isPlaying && currentIndex === index ? 'pause' : 'play'}
            size={40}
            color="#FF5733"
          />
        </TouchableOpacity>
        <Slider
          style={styles.progressBar}
          minimumValue={0}
          maximumValue={duration}
          value={currentPosition}
          minimumTrackTintColor="#FF5733"
          maximumTrackTintColor="#D3D3D3"
          thumbTintColor="#FF5733"
          onSlidingComplete={value => {
            if (currentSound) {
              currentSound.setCurrentTime(value);
              setCurrentPosition(value);
            }
          }}
        />
        <Text style={styles.timeText}>
          {formatTime(currentPosition)} / {formatTime(duration)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  audioContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    gap: 5,
  },
  progressBar: {
    flex: 1,
    height: 40,
    marginHorizontal: 10,
  },
  timeText: {
    fontSize: 14,
    color: '#666',
  },
});

export default AudioPlayer;
