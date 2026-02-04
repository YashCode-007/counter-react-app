import React, { useState } from 'react'
import Styles from './counter.module.css'

const Counter = () => {

    const [num, setNum] = useState(0)

    function incChange() {
        setNum(prev => prev + 1);
    }

    function decChange() {
        setNum(prev => prev > 0 ? prev - 1 : 0)
    }

    function resetChange() {
        if (num !== 0) {
            let isConfirm = window.confirm("Do you want to Reset ?")
            if (isConfirm) {
                setNum(prev => 0);
            }
        }
    }

    return (
        <div className={Styles.parent}>
            <div className={Styles.counter}>
                <div className={Styles.value}>
                    <h1>{num}</h1>
                </div>
                <div className={Styles.btn}>
                    <button onClick={incChange} className={Styles.inc}>+</button>
                    <button disabled={num === 0} onClick={decChange} className={Styles.dec}>-</button>
                </div>
                <div className={Styles.reset}>
                    <button onClick={resetChange}>Reset</button>
                </div>
            </div>
        </div>
    )
}

export default Counter