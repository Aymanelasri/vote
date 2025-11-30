import { configureStore } from "@reduxjs/toolkit";
import CandidateurSlice from "./VoteSlice";

const Store= configureStore({
    reducer:{
        vote:CandidateurSlice,
    }
});

export default Store;