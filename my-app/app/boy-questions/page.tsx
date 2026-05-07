'use client';
import { useRouter } from 'next/navigation';
import BoyLayout from './layout'; 
import styles from '../styles/mainButton.module.css'
import db from '../data/bd.json';
import MythButton from '@/app/components/myth'
import TruthButton from '@/app/components/truth'
import { useState } from 'react';

export default function BoyQuestions(){
    const { questions } = db;
    const boyQuestions = questions.filter((e) => e.participant === 'boy')
    const [currentIndex, setCurrentIndex] = useState(0);
    const [step, setStep] = useState('question'); // 'question', 'answer', 'prize'
    const [isCorrect, setIsCorrect] = useState(false);
    const router = useRouter();

    const currentQuestion = boyQuestions[currentIndex];

    const handleAnswer = (userAnswer: boolean) => {
        const correct = userAnswer === currentQuestion.truth;
        setIsCorrect(correct);
        setStep('answer');
    }

    const handleNext = () => {
        if (currentIndex + 1 < boyQuestions.length) {
            setCurrentIndex(currentIndex + 1);
            setStep('question');
        } else {
            router.push('/prize');
        }
    };
    // Страница с ответом
    if (step === 'answer') {
        return (
            <BoyLayout background="bg-[url('/img/bg5.svg')]">
                <div className=' flex flex-col items-center text-center max-w-[328px] gap-6'>
                    <h2 className="whitespace-pre-line">{isCorrect ? 'вы угадали!' : 'немного\nне угадали!'}</h2>
                    <div className='flex flex-col bg-[var(--white)] rounded-[20px] text-[var(--black)] gap-6 !p-6'>
                        <div>{currentQuestion?.answer}</div>
                        <button onClick={handleNext} className={styles.button}>
                            Дальше
                        </button>
                    </div>
                </div>
            </BoyLayout>
        );
    }

    return (
            <div>
                {!currentQuestion.partnerId ? (
                    <div className='flex flex-col items-center gap-6'>
                        <h2 className='absolute flex flex-col items-center'>
                            <div>Правда ли,</div>
                            <div>что...</div>
                        </h2>
                        <div className='!pt-[60px] relative'>
                            <img src='/img/boy_question.svg' alt="boy" />
                            <div className='max-w-[328px] !p-6 bg-[var(--white)] rounded-[20px] text-[var(--black)] font-medium flex flex-col items-center text-center gap-[24px]'>
                                {currentQuestion.question}
                                <div className='flex gap-[48px]'>
                                    <MythButton onClick={() => handleAnswer(false)} />
                                    <TruthButton onClick={() => handleAnswer(true)} />
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className='flex flex-col items-center gap-6'>
                        <h2 className='flex flex-col items-center'>
                            <div>Правда ли,</div>
                            <div>что...</div>
                        </h2>
                        <div className='max-w-[328px] !p-6 bg-[var(--white)] rounded-[20px] text-[var(--black)] flex flex-col items-center text-center gap-[24px]'>
                            <img src={currentQuestion.partnerLogo} alt="partner" />
                            {currentQuestion.question}
                            <div className='flex gap-[48px]'>
                                <MythButton onClick={() => handleAnswer(false)} />
                                <TruthButton onClick={() => handleAnswer(true)} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
}