import React, { useRef, useEffect, useState } from 'react';
import { View, Image, FlatList, StyleSheet, Dimensions } from 'react-native';

import banner1 from '../assets/banners/Banner1.png';
import banner2 from '../assets/banners/Banner2.png';
import banner3 from '../assets/banners/Banner3.png';
import banner4 from '../assets/banners/Banner4.png';

const { width: viewportWidth } = Dimensions.get('window');

const banners = [
  { id: 1, content: banner1 },
  { id: 2, content: banner2 },
  { id: 3, content: banner3 },
  { id: 4, content: banner4 },
];

const BannerCarousel = () => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const nextIndex = (currentIndex + 1) % banners.length;
      setCurrentIndex(nextIndex);
      if (flatListRef.current) {
        flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
      }
    }, 3000); // Change the banner every 3 seconds

    return () => clearInterval(intervalId);
  }, [currentIndex]);

  return (
    <FlatList
      data={banners}
      renderItem={({ item }) => (
        <View style={styles.slide}>
          <Image source={item.content} style={styles.image} />
        </View>
      )}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
      // style={styles.scrollView}
      ref={flatListRef}
    />
  );
};

const styles = StyleSheet.create({
  scrollView: {
    width: viewportWidth,
    height: 'auto',
    backgroundColor: 'red'
  },
  slide: {
    width: viewportWidth,
    height: viewportWidth * 0.3,
    alignItems: 'center',
  },
  image: {
    width: viewportWidth,
    height: viewportWidth * 0.3,
    objectFit: 'fill'
  },
});

export default BannerCarousel;
