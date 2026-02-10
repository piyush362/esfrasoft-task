import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenWrapperProps {
  backgroundColor?: string;
  header?: React.ReactNode;
  children: React.ReactNode;
}

export default function ScreenWrapper(props: ScreenWrapperProps) {
  const { backgroundColor = '#fff', header } = props;
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: backgroundColor,
        },
      ]}
    >
      {header && header}
      <View style={{ flex: 1, paddingHorizontal: 15 }}>{props.children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
