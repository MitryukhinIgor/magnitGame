export default function GirlLayout({children,  background }: Readonly<{children: React.ReactNode;background?: string;}>) 
{
  return (
    <div className={`${background || 'bg-[url("/img/bg3.png")]'} min-h-screen w-full bg-cover bg-center bg-no-repeat flex justify-center items-center`}>
        {children} 
    </div>
  );
}