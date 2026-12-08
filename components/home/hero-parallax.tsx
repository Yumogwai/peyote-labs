import { ParallaxScene } from '@/components/parallax-scene'

/** Home scene: the cactus follows the pointer, the hand moves the other way. */
export function HeroParallax() {
  return (
    <ParallaxScene
      continues
      art={[
        {
          src: '/hero/hand.webp',
          w: 1017,
          h: 684,
          depth: -24,
          className: '-left-[3%] top-[26%] w-[50vw] md:top-[24%] md:w-[min(50vw,860px)]',
          imgClassName: '[animation-delay:-2s] [animation-duration:7s]',
        },
        {
          src: '/hero/cactus.webp',
          w: 690,
          h: 956,
          depth: 38,
          className: 'left-[44%] top-[6%] w-[46vw] md:left-[47%] md:top-[4%] md:w-[min(28vw,430px)]',
          imgClassName: 'drop-shadow-[0_40px_40px_rgba(40,20,10,.35)]',
        },
      ]}
    />
  )
}
