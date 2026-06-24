import { createSlice } from '@reduxjs/toolkit';

const calculatorSlice = createSlice({
    name: 'calculator',
    initialState: {
        leftOperand: '',
        rightOperand: '',
        operation: '+',
        result: ''
    },
    reducers: {
        setLeft: (state, action) => { state.leftOperand = action.payload },
        setRight: (state, action) => { state.rightOperand = action.payload },
        setOperation: (state, action) => { state.operation = action.payload },
        calculate: (state) => {
            const a = parseFloat(state.leftOperand) || 0;
            const b = parseFloat(state.rightOperand) || 0;
            state.result = state.operation === '+' ? a + b : a - b;
        }
    }
});

export const { setLeft, setRight, setOperation, calculate } = calculatorSlice.actions;
export default calculatorSlice.reducer;