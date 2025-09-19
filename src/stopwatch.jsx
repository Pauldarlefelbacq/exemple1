import { useState, useEffect } from 'react'

export default function Stopwatch(){
    const [seconds, setSeconds] = useState(0)


    function handleClick(){
        setSeconds(0);
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            setSeconds(seconds + 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [seconds]); 

    return (
    <div>
        <div>
            <h2>Temps passé depuis la dernière réinitialisation</h2>
            {seconds} secondes
        </div>
        <button onClick ={handleClick}>Réinitialiser le compteur</button>
    </div>
    )
}