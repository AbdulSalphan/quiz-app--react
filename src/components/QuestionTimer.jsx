import { useState, useEffect } from 'react';

export default function QuestionTimer({timeout, onTimeOut, mode}) {
    const [remainingTime, setRemainingTime] = useState(timeout);
    
    useEffect(() => {
        console.log('SETTING TIMER');
        const timer = setTimeout(onTimeOut, timeout); 
        
        return () => {
            clearTimeout(timer);
        };
    }, [timeout, onTimeOut])


    useEffect(() => {
        console.log('SETTING INTERVAL');
        const interval = setInterval(() => {
            setRemainingTime(prevRemainingTime => prevRemainingTime - 100);
        }, 100);

        return () => {
            clearInterval(interval);
        };
    }, [])

    
    
    return (
        <progress id="question-time" className={mode} max={timeout} value={remainingTime}/>
    );
};
