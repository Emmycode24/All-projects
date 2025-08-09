import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Accordion from './accordion';
import Bmi from './bmi';
import GitHubfinder from './githubfinder';
import Image from './imagecarousel';
import ShoppingList from './shoppinglist';
import VideoPlayer from './videoplayer';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
     <App />
     <Accordion />
     <App/>
     <Bmi />
     <App/>
     <GitHubfinder/>
     <App/>
     <Image/>
     <App/>
     <ShoppingList/>
      <App/>
      <VideoPlayer/>

  </>
  // <React.StrictMode>
);


reportWebVitals();
