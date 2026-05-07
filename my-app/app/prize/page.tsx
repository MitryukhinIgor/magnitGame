"use client"
import Link from "next/link"
import styles from '../styles/mainButton.module.css'
import purplestyles from '../styles/purpleBtn.module.css'
import { useState } from 'react';

export default function Prize() {
    const [copy, setCopy] = useState('/img/copy.svg');

    const copyToClipboard = (text:string) => {
        navigator.clipboard.writeText(text);
    };

    return <>
        <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col gap-[10px] items-center">
                <h2>супер!</h2>
                <h3>Вы отлично справились.</h3>
            </div>
            <div className="rounded-[20px] bg-[var(--white)] flex flex-col text-center gap-6 !p-6 max-w-[328px]">
                <div className="text-[var(--black)] flex flex-col gap-[10px]">
                    <h3 className="font-bold leading-[100%]">Ваш приз:</h3>
                    <div className="font-medium ">Промокод на скидку Х% на все товары марки «ХХХХХ»</div>
                </div>
                <div className="flex flex-col gap-[10px]">
                    <div className="flex justify-between items-center border-[2px] border-[var(--background)] rounded-xl text-[var(--background)] !px-6 !py-4">
                        <div className="font-semibold">XXXXX</div>
                        <button onClick={() => {setCopy('/img/cuccsessCopy.svg')
                                                copyToClipboard('XXXXX')}} 
                                className="hover:transform-[scale(0.95)]"><img src={copy}></img></button>
                    </div>
                    <div className="text-[var(--gray)] text-xs leading-[100%]">Сделайте скриншот или скопируйте, пока промокод не сгорел.</div>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <button onClick={() => {setCopy('/img/cuccsessCopy.svg')
                                        copyToClipboard('XXXXX')}} 
                        className={purplestyles.button}>Скопировать промокод</button>
                <Link href='./'><button className={styles.button}>Выиграть еще промокод</button></Link>
            </div>
        </div>
    </>
}