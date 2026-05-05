import { Children, useEffect, useState } from "react";
import { createContext } from "react";

export const Helper =createContext();
export function Gives({children}){
    let images=["cyber security logo.png","ec council.png","Digital_Forensics.png","STAREX-Banner-2026-scaled.jpg.webp"];
    let [track,settrack]=useState(0);
    let [animation,setanimation]=useState(false);
    useEffect(()=>{
        setTimeout(()=>{
            if(track<images.length-1){

            
            Next();
            }

        },4000);
        setTimeout(()=>{
            if(track>0){
            Prev();
            }

        },10000);

    });
    function Next(){
        if(track<images.length-1){
            settrack(track+1);
        }


    }
    function Prev(){
        if(track>0){
            settrack(track-1);
        }

    }
    let [nav,setnav]=useState();
    let [state,setstate]=useState("SIGN-UP");
    let [signup,setsignup]=useState(false);
    return <Helper.Provider value={{nav,setnav,state,setstate,signup,setsignup,Next,Prev,images,track,animation}}>
        {children}
    </Helper.Provider>

}