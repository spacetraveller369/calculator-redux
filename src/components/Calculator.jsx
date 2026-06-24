import { useSelector, useDispatch } from 'react-redux';
import { setLeft, setRight, setOperation, calculate } from '../store/calculatorSlice';

export function Calculator() {
    // Получаем данные из Redux
    const { leftOperand, rightOperand, operation, result } = useSelector((state) => state.calculator);
    const dispatch = useDispatch();

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
            <h2>Калькулятор (Redux)</h2>
            <input type="number" value={leftOperand} onChange={(e) => dispatch(setLeft(e.target.value))} />
            
            <select value={operation} onChange={(e) => dispatch(setOperation(e.target.value))}>
                <option value="+">+</option>
                <option value="-">-</option>
            </select>

            <input type="number" value={rightOperand} onChange={(e) => dispatch(setRight(e.target.value))} />
            
            <button onClick={() => dispatch(calculate())}>=</button>
            
            <h3>Результат: {result}</h3>
        </div>
    );
}