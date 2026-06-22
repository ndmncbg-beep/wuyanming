const bannerImages = [
  "/assets/brief/factory-workshop-01.jpg",
  "/assets/brief/factory-workshop-04.jpg",
  "/assets/brief/banner-product-collage.jpg"
];

export function BannerCarousel() {
  return (
    <div className="banner-carousel" aria-hidden="true">
      {bannerImages.map((src, index) => (
        <span
          className="banner-slide"
          key={src}
          style={{ backgroundImage: `url("${src}")`, animationDelay: `${index * 4}s` }}
        />
      ))}
    </div>
  );
}
