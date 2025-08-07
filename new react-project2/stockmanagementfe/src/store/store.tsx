import { configureStore } from "@reduxjs/toolkit";
import Amount from "./Amount";
import { TypedUseSelectorHook, useSelector } from "react-redux";


export const store = configureStore({
    reducer: {
        counter: Amount,
    
        
        
        
    }
});

export type StoreState = ReturnType<typeof store.getState>;
export const useAppSelector: TypedUseSelectorHook<StoreState> = useSelector;
