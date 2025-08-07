import { enableMapSet } from "immer";
import { createSlice } from "@reduxjs/toolkit";
import { clear } from "console";

enableMapSet();
//ค่าเริ่มต้น
export interface AmountState {
  name: string;
  amount: number;
  productId: string;
  sellPrice: number;
  stockId: string;
  inStock: number;
}
const initialState = {
  value: new Map<string, AmountState>(),
  selectedProductsRedux: [], // เพิ่ม state เก็บข้อมูลสินค้าที่เลือก
};

export const Amount = createSlice({
  name: "userStore",
  initialState: initialState,
  reducers: {
    increment: (state, action) => {
      //const amount = state.value.get(action.payload) || 0;
      //state.value.set(action.payload, amount + 1);
    },
    decrement: (state, action) => {
      /*  const amount = state.value.get(action.payload);
      state.value.set(action.payload, amount ? amount - 1 : 0); */
    },

    setAmount: (state, action) => {
      console.log(22, action);
      const data = new Map<string, any>(
        JSON.parse(JSON.stringify(Array.from(state.value)))
      );
      console.log(55, data);

      //data.set(action.payload.name, action.payload.amount || 0);
      const productAmount: AmountState = {
        name: action.payload.name,
        amount: action.payload.amount || 1,
        productId: action.payload.productId,
        sellPrice: action.payload.sellPrice,
        stockId: action.payload.stockId,
        inStock: action.payload.inStock,
      };
      data.set(productAmount.productId, productAmount);
      state.value = data;
    },
    removefromCart: (state, action) => {
      const updatedValue = new Map(state.value);
      updatedValue.delete(action.payload.productId);
      state.value = updatedValue;
    },

    confirmRemoveItem: (state, action) => {
      const updatedValue = new Map(state.value);
      updatedValue.delete(action.payload.productId);
      state.value = updatedValue;
    },
    clearItem: (state) => {
      state.value = new Map<string, AmountState>();
    },
  },
});

export const {
  increment,
  decrement,
  setAmount,
  removefromCart,
  confirmRemoveItem,
 clearItem,
} = Amount.actions;
export default Amount.reducer;
