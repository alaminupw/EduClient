import React, { useEffect, useRef } from "react";
import './FunFactorCom.css';

const Counter = ({ target }) => {
    const ref = useRef();

    useEffect(() => {
        let start = 0;
        const duration = 3000; // কত সময় ধরে কাউন্ট হবে (মিলিসেকেন্ডে)
        const increment = target / (duration / 16); // প্রতি ফ্রেমে কত করে বাড়বে

        const updateCounter = () => {
            start += increment;
            if (start < target) {
                ref.current.innerText = Math.ceil(start);
                requestAnimationFrame(updateCounter);
            } else {
                ref.current.innerText = target;
            }
        };

        updateCounter();
    }, [target]);

    return <span ref={ref}>0</span>;
};

export default Counter;