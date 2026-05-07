export default function PrizeLayout({children }: Readonly<{children: React.ReactNode;}>) 
{
  return (
    <div className={`bg-[url("/img/bg5.png")] min-h-screen w-full bg-cover bg-center bg-no-repeat flex justify-center items-center`}>
        {children} 
    </div>
  );
}