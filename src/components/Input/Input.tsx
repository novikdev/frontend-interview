import type React from 'react';
import styles from './Input.module.css';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const Input: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className={styles.Root}>
      <input
        className={styles.Input}
        onChange={(event) => onChange(event.currentTarget.value)}
        value={value}
      />
    </div>
  );
};

export default Input;
