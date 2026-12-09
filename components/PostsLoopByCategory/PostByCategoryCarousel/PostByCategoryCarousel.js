"use client";

import { useState } from "react";
import { PostByCategoryCard } from "../PostByCategoryCard";

const ITEMS_PER_SLIDE_CLASSES = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

export const PostByCategoryCarousel = ({
  posts,
  displayInformation = [],
  itemsPerSlide = 3,
  navigation = "arrows",
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const totalSlides = Math.ceil(posts.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev < totalSlides - 1 ? prev + 1 : 0
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev > 0 ? prev - 1 : totalSlides - 1
    );
  };

  if (!posts.length) {
    return null;
  }
const itemsPerSlideClass =
  ITEMS_PER_SLIDE_CLASSES[itemsPerSlide] ||
  ITEMS_PER_SLIDE_CLASSES[3];

  return (
    <div className="relative w-full py-3">
      {/* Slides */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentSlide * 100}%)`,
          }}
        >
          {Array.from({ length: totalSlides }).map((_, slideIndex) => {
            const slidePosts = posts.slice(
              slideIndex * itemsPerSlide,
              slideIndex * itemsPerSlide + itemsPerSlide
            );

            return (
              <div
                key={slideIndex}
                className={`grid min-w-full grid-cols-1 gap-6 md:grid-cols-2 ${itemsPerSlideClass}`}
              >
                {slidePosts.map((post) => (
                  <PostByCategoryCard
                    key={post.id}
                    post={post}
                    displayInformation={displayInformation}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      {navigation === "arrows" && totalSlides > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Article précédent"
            className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition hover:bg-gray-100"
          >
            ←
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Article suivant"
            className="absolute right-0 top-1/2 z-10 flex h-10 w-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition hover:bg-gray-100"
          >
            →
          </button>
        </>
      )}

      {/* Dots */}
      {navigation === "dots" && totalSlides > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Aller à la slide ${index + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                currentSlide === index
                  ? "w-6 bg-primary"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};