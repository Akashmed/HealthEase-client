import React from 'react';
import HomePage from '../pages/home/HomePage';
import { Outlet } from 'react-router-dom';

const Main = () => {
    return (
        <div className='bg-black min-h-screen'>
            <Outlet/>
        </div>
    );
};

export default Main;