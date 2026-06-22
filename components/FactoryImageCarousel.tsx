import Image from "next/image";

const factoryCarouselImages = [
  {
    src: "/assets/brief/factory-workshop-01.jpg",
    alt: "Ningbo Target factory workshop"
  },
  {
    src: "/assets/brief/factory-workshop-04.jpg",
    alt: "Ningbo Target production workshop"
  },
  {
    src: "/assets/brief/factory/measurement-apparatus/factory-measurement apparatus-02.png",
    alt: "Ningbo Target measurement apparatus"
  }
];

export function FactoryImageCarousel() {
  return (
    <div className="factory-image-carousel" aria-label="Factory and inspection image carousel">
      {factoryCarouselImages.map((image, index) => (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          key={image.src}
          sizes="(max-width: 980px) 100vw, 50vw"
          style={{ animationDelay: `${index * 4}s` }}
        />
      ))}
    </div>
  );
}
