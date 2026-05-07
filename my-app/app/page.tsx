import Link from "next/link"
import styles from './styles/mainButton.module.css'


export default function Home() {
  return <>
    <div className="flex flex-col gap-3 items-center">
      <div className="flex flex-col w-100% max-w-xs items-center gap-[10px]">
        <h1>
          <span className="block text-[44px]">Правда</span>
          <span className="block text-[36px]">или миф?</span>
        </h1>
        <span className="text-center text-sm leading-[100%] {/*font-semibold*/}">Проверьте, что вы знаете о подарках, привычках и стереотипах и получите приз.</span>
        <Link href='/participant'><button className={styles.button} >Играть</button></Link>
        <Link href='/rules'><sub className="text-[#FFC7F9] border-b">Полные правила акции</sub></Link>
      </div>
      <div>
        <img src='/img/win_img.svg' />
      </div>
    </div>
  </>
}