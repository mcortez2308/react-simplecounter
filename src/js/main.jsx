import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'
import { Layout } from './pages/Layout';
import SimpleCounter from './pages/SimpleCounter';
//import SimpleCounterEffect from './pages/SimpleCounterEffect';

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <Layout />
  </>
)