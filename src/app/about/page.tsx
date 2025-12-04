import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about_hero");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
            About TaskConverter Pro
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            We are dedicated to building tools that are not only powerful but
            also intuitive and beautiful.
          </p>
        </div>

        {aboutImage && (
          <div className="w-full">
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={1200}
              height={600}
              className="rounded-lg shadow-xl object-cover aspect-[2/1]"
              data-ai-hint={aboutImage.imageHint}
            />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight font-headline">
              Our Mission
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Our mission is to simplify complexity. We believe that powerful
              software doesn&apos;t have to be complicated. TaskConverter Pro is
              the embodiment of this philosophy, offering a suite of tools that
              streamline your workflow and let you focus on what truly matters.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight font-headline">
              Our Vision
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              We envision a world where technology empowers creativity and
              productivity without friction. We are constantly innovating,
              exploring new ways to make our tools more efficient, more
              customizable, and more delightful to use for professionals across
              all industries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
