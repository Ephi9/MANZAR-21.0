'use client';

import React from 'react';
import { AuthUI } from '@/components/ui/auth-ui';

interface Props {
  onClose?: () => void;
  isModal?: boolean;
}

export function GeneralRegistrationForm({ onClose, isModal = false }: Props) {
  return <AuthUI embedded={true} isModal={isModal} onClose={onClose} />;
}

export default GeneralRegistrationForm;
