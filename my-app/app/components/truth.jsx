export default function TruthButton({onClick}){
    return <div className="flex flex-col items-center gap-[4px]">
        <button onClick={onClick} className="hover:animate-bounce active:scale-95"><img src='/img/yes.svg'/></button>
        <div className="text-[10px] font-bold leading-[100%] text-[var(--black)]">Правда</div>
    </div>
}