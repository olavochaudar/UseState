import React from 'react';
import { PainelContador } from './PainelContador';

export function Button({ onClick, children, disabled = false }) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
