export default function PairLayout({children,  background }: Readonly<{children: React.ReactNode;background?: string;}>) 
{
  return (
    <div className={`${background || 'bg-[url("/img/bg4.png")]'} min-h-screen w-full bg-cover bg-center bg-no-repeat flex justify-center items-center`}>
        {children} 
    </div>
  );
}