import type React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Input from '../../../../components/Input/Input';
import styles from './Point.module.css';
import { type OrderFormState, addressChange } from '../../store/orderFormSlice';

type Props = {
  sequence: number;
};

const Point: React.FC<Props> = ({ sequence }) => {
  const point = useSelector((state: OrderFormState) => state.points[sequence]);
  const dispatch = useDispatch();

  return (
    <div className={styles.Root}>
      <label>
        <div className={styles.AddressLabel}>Address:</div>
        <Input
          value={point.address}
          onChange={(address) => dispatch(addressChange({ sequence, address }))}
        />
      </label>
    </div>
  );
};

export default Point;
