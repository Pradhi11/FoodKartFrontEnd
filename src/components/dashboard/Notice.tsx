import { Text, StyleSheet, View, SafeAreaView } from 'react-native';
import React, { Component } from 'react';
import { NoticeHeight } from '@utils/Scaling';
import CustomText from '@components/ui/CustomText';
import { Fonts } from '@utils/Constants';
import { Defs, Svg, Path, Use, G } from 'react-native-svg';
import { wavyData } from '@utils/dummyData';

export default class Notice extends Component {
  render() {
    return (
      <View style={{ height: NoticeHeight }}>
        <View style={styles.continer}>
          <View style={styles.noticeContiner}>
            <SafeAreaView style={{ padding: 10 }}>
              <CustomText
                style={styles.heading}
                variants="h8"
                fontFamily={Fonts.SemiBold}
              >
                It's raining near location
              </CustomText>

              <CustomText style={styles.textCenter} variants="h9">
                Our Delivery partner may take longer to reach you!
              </CustomText>
            </SafeAreaView>
          </View>
        </View>

        <Svg
          width="100%"
          height="35"
          fill="#CCD5E4"
          viewBox="0 0 4000 1000"
          preserveAspectRatio="none"
          style={styles.wave}
        >
          <Defs>
            <Path id="wavepath" d={wavyData} />
          </Defs>
          <G>
            <Use href="#wavepath" y="321" />
          </G>
        </Svg>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  continer: {
    backgroundColor: '#CCD5E4',
  },
  noticeContiner: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#CCD5E4',
  },
  textCenter: {
    textAlign: 'center',
    marginBottom: 8,
  },
  heading: {
    color: '#2D3875',
    marginBottom: 8,
    textAlign: 'center',
  },
  wave: {
    width: '100%',
    transform: [{ rotateX: '180deg' }],
  },
});
