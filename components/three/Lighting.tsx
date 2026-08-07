"use client";

/**
 * Professional 3-point lighting — key, rim, and fill.
 * The blue rim light behind the character is what sells the
 * dark-navy editorial look.
 */
export default function Lighting() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 6, 5]} intensity={3} />
      <pointLight position={[-4, 3, -3]} intensity={12} distance={12} />
      <pointLight position={[0, 2, 5]} intensity={5} distance={10} />
    </>
  );
}
