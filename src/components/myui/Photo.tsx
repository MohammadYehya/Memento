"use client";

import Image from "next/image";
import { useState } from "react";
import PhotoModal from "./PhotoModal";

export default function Photo({
  src,
  alt,
  width,
  height,
  photoName,
  isFavorited = false,
}: any) {
  const [showModal, setShowModal] = useState(false);
  function toggleModal() {
    setShowModal(!showModal);
  }
  return (
    <>
      <div>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          style={{ objectFit: "cover", objectPosition: "center" }}
          onClick={() => setShowModal(true)}
        />
      </div>
      {showModal && <PhotoModal src={src} alt={alt} onClose={toggleModal}/>}
    </>
  );
}
