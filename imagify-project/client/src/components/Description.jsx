import React from "react";
import { assets } from "../assets/assets";
const Description = () => {
  return (
    <div className="flex flex-col items-center justify-center my-24 p-6 md:px-28">
      <h1 className="text-3xl sm:text-4xl font-bold text-center">
        Create AI Images
      </h1>
      <p className="text-grey-500 text-center">
        Turn your imaginations into visuals
      </p>
      <div className="flex flex-col items-center justify-center gap-5 md:gap-14 md:flex-row ">
        <img
          src={assets.sample_img_1}
          alt=""
          className="rounded-lg w-80 xl:w-96"
        />
        <div className="flex flex-col items-center justify-center mt-4">
          <h2 className="text-3xl font-medium mx-w-lg mb-4">
            Introducing the AI-Powered Text to Image Generator
          </h2>
          <p className="text-grey-600 text-center mb-4">
            Easily bringing your ideas to life with our free AI Image Generator.
            Whether you need stunning visuals or unique imagery, our tool
            trnsanforms your text into captivating images in seconds. Unleash
            your creativity and explore endless possibilities with our
            AI-powered solution.Imagine it, describe it, and watch it instantly.
          </p>
          <p className="text-grey-600 text-center">
            Simply type in a text prompt, and our cutting-edge AI will generate
            high-quality mages in seconds. From product visuals to character
            designs and potraits, even concepts that don't yet exist can be
            visualized effortlessly. Powerred by advanced AI technology, the
            creative possibibiities are limitless!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Description;
