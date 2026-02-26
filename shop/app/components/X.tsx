
interface NumTxt{
num:number;
text:string
}
 
const X=({num,text}:NumTxt)=>{
    return (
        <>
        
        <div
        
         className="group inline-flex min-h-[150px] group-hover:min-h-[150px] items-baseline  p-2 text-white transition-all duration-300 ease-in-out  m-2  group-hover:inline-block group-hover:text-center flex justify-center align-middle  group-hover:bg-green  ">
            <h1 className="text-[96px] group-hover:text-[48px] m-0 group-hover:items-baseline ">{num}x</h1>
            <p className="text-[32px] m-1  hidden group-hover:text-[24px] group-hover:block   transition-all duration-300">{text}</p>
        </div>
        </>
    );
}

export default X;