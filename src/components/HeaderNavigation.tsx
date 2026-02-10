import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { StepBack } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const BASE_HEADER_NAVIGATION_HEIGHT = 60;

interface HeaderNavigationProps {
  title: string;
}

export default function HeaderNavigation(props: HeaderNavigationProps) {
  const navigation = useNavigation();

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {navigation.canGoBack() && (
        <TouchableOpacity
          onPress={handleBackNavigation}
          hitSlop={15}
          style={styles.backButtonContainer}
        >
          <StepBack color={'black'} size={20} />
        </TouchableOpacity>
      )}
      <View style={styles.titleContainer}>
        <Text style={styles.headerTitleText}>{props.title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: BASE_HEADER_NAVIGATION_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.06)',
  },
  backButtonContainer: {
    paddingHorizontal: 20,
  },
  titleContainer: {
    width: '75%',
    paddingHorizontal: 16,
  },
  headerTitleText: {
    fontSize: 20,
    fontWeight: 'bold',
    // textAlign: 'center',
  },
});
