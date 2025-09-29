import {
  View,
  Text,
  StyleSheet,
  Platform,
  Animated as RNAnimited,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useRef } from 'react';
import {
  CollapsibleContainer,
  CollapsibleScrollView,
  CollapsibleHeaderContainer,
  withCollapsibleContext,
  useCollapsibleContext,
} from '@r0b0t3d/react-native-collapsible';
import { NoticeHeight, screenHeight } from '@utils/Scaling';
import Geolocation from '@react-native-community/geolocation';
import { reverseGeoCode } from '@services/MapService';
import { useAuthStore } from '@states/authStore';
import NoticeAnimiation from './NoticeAnimiation';
import Visuals from './Visuals';
import Icon from 'react-native-vector-icons/Ionicons';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { RFValue } from 'react-native-responsive-fontsize';
import CustomText from '@components/ui/CustomText';
import { Fonts } from '@utils/Constants';
import AnimatedHeader from './AnimatedHeader';

const NOTICE_HEIGHT = -(NoticeHeight + 12);

const ProductDashboard = () => {
  const { user, setUser } = useAuthStore();
  const noticePosiotion = useRef(new RNAnimited.Value(NOTICE_HEIGHT)).current;

  const { scrollY, expand } = useCollapsibleContext();
  const previousScroll = useRef<number>(0);

  const backToTopStyle = useAnimatedStyle(() => {
    const isScrollingUp = scrollY.value < previousScroll.current && scrollY.value > 180;
    console.log("isScrollingUp",isScrollingUp)
    const opacity = withTiming(isScrollingUp ? 1 : 0, { duration: 300 });
        console.log("opacity",opacity)

    const translateY = withTiming(isScrollingUp ? 0 : 10, { duration: 300 });
        console.log("translateY",translateY)

    previousScroll.current = scrollY.value;
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const slideUp = () => {
    RNAnimited.timing(noticePosiotion, {
      toValue: NOTICE_HEIGHT,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  };

  const slideDown = () => {
    RNAnimited.timing(noticePosiotion, {
      toValue: 0,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  };

  useEffect(() => {
    const updateUser = () => {
      Geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;
          reverseGeoCode(latitude, longitude, setUser);
        },
        err => console.log('API error', err),
        {
          enableHighAccuracy: false,
          timeout: 15000,
        },
      );
    };

    //slideDown()
    //slideUp()
   // updateUser();
  }, []);

  return (
    <NoticeAnimiation noticePosition={noticePosiotion}>
      <>
        <Visuals />
        <SafeAreaView />
        <Animated.View style={[styles.backToTopButton, backToTopStyle]}>
          <TouchableOpacity
            onPress={() => {
              scrollY.value = 0;
              expand();
            }}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <Icon
              name="arrow-up-circle-outline"
              color="white"
              size={RFValue(20)}
            />
            <CustomText
              variants="h9"
              style={{ color: 'white' }}
              fontFamily={Fonts.SemiBold}
            >
              Back to top
            </CustomText>
          </TouchableOpacity>
        </Animated.View>


        {/* <CollapsibleContainer style={styles.panelContiner}>
        <CollapsibleHeaderContainer containerStyle={styles.transparent}>
        <AnimatedHeader />

        </CollapsibleHeaderContainer>
        </CollapsibleContainer> */}
      </>
    </NoticeAnimiation>
  );
};

const styles = StyleSheet.create({
  panelContiner: {
    flex: 1,
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  backToTopButton: {
    position: 'absolute',
    alignItems: 'center',
    top: Platform.OS === 'ios' ? screenHeight * 0.18 : 100,
    flexDirection: 'row',
    gap: 4,
    backgroundColor: 'black',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    zIndex: 999,
   
    elevation: 5,
  },
});

export default withCollapsibleContext(ProductDashboard);
