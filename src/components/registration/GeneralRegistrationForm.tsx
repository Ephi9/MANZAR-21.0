'use client';

import React from 'react';
import { RegistrationsMaskOff } from './RegistrationsMaskOff';

interface Props {
  onClose?: () => void;
  isModal?: boolean;
}

export function GeneralRegistrationForm({ onClose, isModal = false }: Props) {
  return <RegistrationsMaskOff isModal={isModal} onClose={onClose} />;
}

export default GeneralRegistrationForm;
