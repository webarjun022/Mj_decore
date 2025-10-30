import ServiceLayout from '../ServiceLayout';
import Image from 'next/image';

export default function BirthdayService() {
  return (
    <ServiceLayout
      title="Make Every Birthday Unforgettable!"
      subtitle="Celebrating Life's Special Moments"
      image="/images/event4.jpeg"
      description="At MJ Decor, we bring fun, creativity, and excitement to every birthday celebration. Whether it's a first birthday or a milestone bash, our team designs personalized themes, decorations, and entertainment to make the day truly special."
      highlights={[
        "Themed décor and styling",
        "Balloon & floral arrangements",
        "Cake table design",
        "Entertainment setup (music, games, etc.)",
        "Kids and adult party concepts"
      ]}
      ctaText="Plan Your Birthday Party"
    >
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-navy mb-6">Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/optimized-images/event4.webp"
              alt="Birthday Party 1"
              fill
              loading="lazy"
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/optimized-images/event5.webp"
              alt="Birthday Party 2"
              fill
              loading="lazy"
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/optimized-images/event10.webp"
              alt="Birthday Party 3"
              fill
              loading="lazy"
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/optimized-images/event11.webp"
              alt="Birthday Party 4"
              fill
              loading="lazy"
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image
              src="/optimized-images/event12.webp"
              alt="Birthday Party 5"
              fill
              loading="lazy"
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}
