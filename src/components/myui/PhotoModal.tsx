'use client'
import Image from 'next/image'

export default function PhotoModal({src, alt, onClose} : any) {
    if (!src) return null;
  return (
    <div>
        <div>
            <button onClick={onClose}>
                Close
            </button>
            <div>
                <Image src={src} alt={alt} layout='fill' style={{objectFit: 'cover', objectPosition: 'center'}}/>
            </div>
        </div>
    </div>
  )
}