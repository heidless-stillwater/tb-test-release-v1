import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "home_hero");

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="order-2 md:order-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary font-headline tracking-tight">
            TaskBadger
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0">
            Supercharge your productivity with the ultimate tool for seamless task
            management and unit conversions. Built for professionals who value
            time and precision.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <span className="text-4xl font-bold text-foreground">$20</span>
            <Button size="lg" className="text-lg font-semibold px-8 py-6">
              Buy Now
            </Button>
          </div>
        </div>
        <div className="order-1 md:order-2">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={1200}
              height={800}
              className="rounded-lg shadow-2xl aspect-[3/2] object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
        </div>
      </div>
    </div>
  );
}
