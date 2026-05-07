'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'
import styles from '../styles/mainButton.module.css'

export default function Participant() {
    const [gender, setGender] = useState('')
    const router = useRouter();

    const routes = {
        female: '/girl-questions',
        male: '/boy-questions',
        pair: '/pair-questions'
    }

    useEffect(() => {
        const savedGender = localStorage.getItem('gender');
        if (savedGender) {
            setGender(savedGender);
        }
    }, []);

    const handleGenderSelect = (value: string) => {
        setGender(value);
        localStorage.setItem('gender', value);
    };

    const handleContinue = () => {
        if (gender && routes[gender as keyof typeof routes]) {
          router.push(routes[gender as keyof typeof routes]);
        } else {
          alert('Пожалуйста, выберите пол');
        }
      };
    

    return <>
        <div className='flex flex-col gap-3 items-center'>
            <h2>Кто участвует?</h2>
            <select className='min-h-8 min-w-xs bg-(--background)/20 rounded-md appearance-none p-[10px] text-center border border-(--black) hover:bg-(--background)/30'
                value={gender} onChange={(e) => handleGenderSelect(e.target.value)}>
                <option value="" disabled>Выберите пол</option>
                <option value="female">Девушка</option>
                <option value="male">Мужчина</option>
                <option value="pair">Пара</option>
            </select>
            <button className={styles.button} onClick={handleContinue}>Начать</button>
        </div>
    </>
}