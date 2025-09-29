import { View, Text, StyleSheet,Animated } from 'react-native';
import React, { FC } from 'react';
import { NoticeHeight } from '@utils/Scaling';
// import Animated from 'react-native-reanimated';
import Notice from '@components/dashboard/Notice';

const NOTICE_HEIGHT = -(NoticeHeight + 12);

const NoticeAnimiation: FC<{
  noticePosition: any;
  children: React.ReactElement;
}> = ({ noticePosition, children }) => {
  return (
    <View style={styles.continer}>
        <Animated.View style={[styles.noticeContiner,{transform:[{translateY:noticePosition}]}]}>
           <Notice />
        </Animated.View>
        <Animated.View style={[styles.contentContiner,{
            paddingTop: noticePosition.interpolate({
                inputRange:[NOTICE_HEIGHT,0],
                outputRange:[0,NOTICE_HEIGHT+20]
            })
        }]}>
            {children}

        </Animated.View>
     
    </View>
  );
};

const styles = StyleSheet.create({
  noticeContiner: {
    width: '100%',
    zIndex: 999,
    position: 'absolute',
  },
  contentContiner: {
    flex: 1,
    width: '100%',
  },
  continer: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
export default NoticeAnimiation;
