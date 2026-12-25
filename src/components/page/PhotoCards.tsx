import Image from 'next/image'

export type PhotoCard = { title: string; body: string; image: string }

const PhotoCards = ({ items }: { items: PhotoCard[] }) => (
  <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
    {items.map(({ title, body, image }, index) => (
      <li key={title}>
        <div className="relative mb-6 aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)]">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <h3 className="text-[22px] font-bold text-balance">
          {index + 1}. {title}
        </h3>
        <p className="mt-3 text-base tracking-[-0.02em] text-foreground/80">
          {body}
        </p>
      </li>
    ))}
  </ol>
)

export default PhotoCards
