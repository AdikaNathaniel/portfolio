import Image from 'next/image'
import { workExperience } from '@/data'
import { Button } from './MovingBorders'

export default function Experience() {
  return (
    <section id="experience" className="py-20" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="heading">
        My <span className="text-purple">Work Experience</span>
      </h2>

      <div className="mt-12 flex w-full flex-col gap-6">
        {workExperience.map(({ id, title, company, desc, thumbnail }) => (
          <Button
            as="article"
            key={id}
            duration={10000 + id * 1200}
            containerClassName="group w-full"
            className="justify-start gap-4 px-4 py-5 text-left sm:gap-7 sm:px-8 sm:py-7 lg:px-10"
          >
            <Image
              src={thumbnail}
              alt=""
              width={128}
              height={100}
              className="h-12 w-12 shrink-0 object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-3 sm:h-20 sm:w-24 lg:h-24 lg:w-32"
            />
            <div>
              <h3 className="text-lg font-bold leading-snug sm:text-xl lg:text-2xl">
                {title} at <span className="text-purple">{company}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white-100 sm:text-base">
                {desc}
              </p>
            </div>
          </Button>
        ))}
      </div>
    </section>
  )
}
