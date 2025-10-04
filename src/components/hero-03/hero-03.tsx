import { Badge } from "@/components/ui/badge";





const Hero03 = () => {
  return (
    <div className=" w-full flex flex-col gap-16 items-center justify-center px-6 py-16">
      <div className="text-center max-w-3xl">
        <Badge
          variant="secondary"
          className="rounded-full py-1 border-border"
          asChild
        >
       
        </Badge>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter">
        Abuot me
        </h1>
        <p className="mt-6 md:text-lg">
        We are a diverse, ambitious team excited about what we do. We aim to build a culture, focusing on people over process. We believe in a Dream Team where great and good people can work together to bring about a revolutionary change that benefits mankind.
        </p>
        <img src="../../../public/240_F_977625593_rO0u4QRw7MGuXn9zNXl04KNKfLscwN0L.jpg" className="w-full" alt="" /> 
      </div>
   
    
    </div>
  );
};

export default Hero03;
