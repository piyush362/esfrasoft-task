import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native';
import React from 'react';

interface LoadingModalProps {
  isVisible: boolean;
  message?: string;
}

export default function LoadingModal(props: LoadingModalProps) {
  return (
    <Modal visible={props.isVisible} transparent>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            width: '80%',
            height: 200,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 20,
            backgroundColor: '#fff',
            borderColor: '#000',
            borderWidth: 1,
          }}
        >
          <ActivityIndicator size="small" color="#000" />
          {props.message && (
            <Text
              style={{
                fontSize: 15,
                color: '#000',
                textAlign: 'center',
              }}
            >
              {props.message}
            </Text>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({});
