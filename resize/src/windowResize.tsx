import { useCallback, useEffect, useLayoutEffect, useState } from 'react';

interface WindowSize{
    widht:number;
    height:number;
}

export default function useWindowSize(){
    const [windowSize,setWindowSize]=useState<WindowSize>({
        width:0,
        height:0
    })

    const handleResize = useCallback(()=>{
        setWindowSize((prev)=>({
            ...prev,
            width:window.innerWidth,
            height:window.innerHeight
        }))
    },[])
    
    useLayoutEffect(()=>{
        handleResize();
    },[handleResize])

    useEffect(()=>{
        window.addEventListener('resize',handleResize);
        return ()=>{
            window.removeEventListener('resize',handleResize)
        }
    },[handleResize])

    return windowSize;



}
