import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CirclePlay } from "lucide-react";



const Hero04 = () => {
  return (
  <div>
    <h1 className="font-bold text-[#023F3A] dark:text-amber-50 text-[100px] text-center">Consulting</h1>
      <div className="min-h-screen flex items-center justify-center overflow-hidden">
      <div className="max-w-(--breakpoint-xl) w-full mx-auto grid lg:grid-cols-2 gap-12 px-6 py-12 lg:py-0">
        <div className="my-auto">
          <Badge
            variant="secondary"
            className="rounded-full py-1 border-border"
            asChild
          >
           
          </Badge>
          <h2 className="mt-6 text-center text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-semibold leading-[1.2]! tracking-tighter">
        Setting up New Projects Export and Import
          </h2>
          <p className="mt-3 max-w-[60ch] text-lg">
         We assist companies in successfully entering and expanding in India's vast agricultural sector through the following services: Market Entry & Presence in India, Business Partner Identification, Agricultural Project Setup, Export and Import.
Helping Businesses Enter and Grow in India's Agricultural Marke
          </p>
          <div className="mt-12 flex items-center gap-4">
            <Button size="lg" className="rounded-full text-base">
              Available Projects <ArrowUpRight className="h-5! w-5!" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full text-base shadow-none"
            >
              <CirclePlay className="h-5! w-5!" /> Watch Demo
            </Button>
          </div>
        </div>
          <img className="w-full aspect-video lg:aspect-auto lg:w-[1000px] lg:h-[calc(100vh-4rem)] bg-accent rounded-xl" src="../../../public/2025-03-12-16-25-15c95fd3ae0d740427f19c779208b30b.jpg" />
      </div>
    </div>
  </div>
  );
};

export default Hero04;
