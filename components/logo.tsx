import Image from "next/image"

export function Logo() {
  return (
    <div className="relative w-[60px] h-[60px]">
      <Image
        src="https://i.ibb.co.com/SD3NTZBp/tirrexBW.png"
        alt="tirrex nation"
        fill
        className="object-contain"
        priority
      />
    </div>
  )
}
