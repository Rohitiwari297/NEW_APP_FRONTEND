import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/authSlicer.js'
import userReducer from '../features/user/userSlicer.js'
import categoryReducer from '../features/category/categorySlicer.js'
import articleReducer from '../features/article/articleSlicer.js'


const store = configureStore({
    reducer: {
        auth: authReducer,
        user: userReducer,
        category: categoryReducer,
        article: articleReducer,
    },
})

export default store