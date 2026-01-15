import React from 'react';
import {Route, Routes} from 'react-router-dom';
import App from './App.jsx';
import SingleProductView from './SingleProductView.jsx';
const NavigationComponent = () => {
    return (
        <Routes>
            <Route index element={<App/>} /> 
            <Route Path='/product/:id' element={<SingleProductView/>}>

            </Route>
        </Routes>
    );
};

export default NavigationComponent;