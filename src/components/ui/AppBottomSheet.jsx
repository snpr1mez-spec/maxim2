import React from 'react';
import AppModal from './AppModal';

// Обёртка над AppModal для семантики (тот же принцип, выезд снизу)
export default function AppBottomSheet(props) {
  return <AppModal {...props} />;
}