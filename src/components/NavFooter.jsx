
import { useState,useContext } from 'react'
import { IsLoginSuccess, IsLogout } from './IsAuth'




export function HomeNav () {
    
    

    return (
        <>
        <div class="fixed-top">
            {/* MY CUSTOM LINE NAV BELOW */}
            <nav class="navbar navbar-expand-lg bg-body-tertiary my-nav"> 
                <div class="container-fluid ">
                
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon resive-navbar-toggle-icon-resize"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarText">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <a class="nav-link active" aria-current="page" href="/home">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/contact">Contact</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/login">Login</a>
                    </li>
                    <IsLoginSuccess>
                        {/* CONTENT ONLY SHOWS WHEN USER IS LOGGEN IN */}
                    </IsLoginSuccess>
                    </ul>
                    <span class="navbar-text">
                        
                        <IsLogout>
                            {/* LOGOUT CONTENT */}
                        </IsLogout>
                    </span>
                </div>
                </div>

              
            </nav>

            


        </div>
        
           
            
        </>
    );
}


export function Nav () {

    return (
        <>
            <div className='fullNav'>
                <div className="NavFooterContainer">
                    <div className="nav-top"style={{padding:"10px",fontSize:"20px"}}>
                        <ul style={{display:"flex",justifyContent:"space-around",}}>
                            
                            <li style={{listStyle:"none"}} >
                                <a style={{color:"black",textDecoration:"none"}} href="/">Home</a>
                            </li>
                             <li style={{listStyle:"none"}} >
                                <a style={{color:"black",textDecoration:"none"}} href="/contact">Contact</a>
                            </li>
                             <li style={{listStyle:"none"}} >
                                <a style={{color:"black",textDecoration:"none"}} href="/login">Login</a>
                            </li>
                            <li style={{listStyle:"none"}} >
                                <a style={{color:"black",textDecoration:"none"}} href="/register">Register</a>
                            </li>

                            
                        </ul>

                        

                    </div>

                </div>
            
            </div>
            
        </>
    );
}




//FOOTER//
export function Footer () {

    return (
        <>
            <div className="footer"style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                <h1>Footer 2025</h1>
            </div>
        </>
    );
}