const SplitReveal = lazy(() => import('../components/showcase/SplitReveal'))
const ShimmerText = lazy(() => import('../components/showcase/ShimmerText'))
const MagneticButton = lazy(() => import('../components/showcase/MagneticButton'))
const SpotlightCard = lazy(() => import('../components/showcase/SpotlightCard'))
const TiltCard = lazy(() => import('../components/showcase/TiltCard'))
const AuroraBackground = lazy(() => import('../components/showcase/AuroraBackground'))
const DotFieldBackground = lazy(() => import('../components/showcase/DotFieldBackground'))
const StaggerList = lazy(() => import('../components/showcase/StaggerList'))
const InfiniteMarquee = lazy(() => import('../components/showcase/InfiniteMarquee'))
const GlitchText = lazy(() => import('../components/showcase/GlitchText'))
const FloatingDock = lazy(() => import('../components/showcase/FloatingDock'))
const UnderlineTabs = lazy(() => import('../components/showcase/UnderlineTabs'))
const FlipCard3D = lazy(() => import('../components/showcase/FlipCard3D'))
const PerspectiveGrid = lazy(() => import('../components/showcase/PerspectiveGrid'))
const DriftWall = lazy(() => import('../components/showcase/DriftWall'))
const GhostFibers = lazy(() => import('../components/showcase/GhostFibers'))
const DepthCarousel = lazy(() => import('../components/showcase/DepthCarousel'))
const GlowCursor = lazy(() => import('../components/showcase/GlowCursor'))
const GradientWaves = lazy(() => import('../components/showcase/GradientWavesDetail'))
const InfiniteSpiral = lazy(() => import('../components/showcase/InfiniteSpiralItem'))
const MoltenMetal = lazy(() => import('../components/showcase/MoltenMetal'))
const MorphSlider = lazy(() => import('../components/showcase/MorphTransition'))
const ParticleText = lazy(() => import('../components/showcase/ParticleText'))
const RippleDistortion = lazy(() => import('../components/showcase/RippleDistortion'))
const ScrollExpand = lazy(() => import('../components/showcase/ScrollExpand'))
import { lazy } from 'react'
import type { ComponentEntry } from '../types'
const SplitFlapText = lazy(() => import('../components/showcase/SplitFlapText'))
const TextLoop = lazy(() => import('../components/showcase/TextLoop'))
const WarpText = lazy(() => import('../components/showcase/WrapText'))
const AccordionGallery = lazy(() => import('../components/showcase/AccordionGallery'))
const AnimatedList = lazy(() => import('../components/showcase/AnimatedList'))
const Antigravity = lazy(() => import('../components/showcase/Antigravity'))
const Aurora = lazy(() => import('../components/showcase/Aurora'))
const BlurText = lazy(() => import('../components/showcase/BlurText'))
const BlobCursor = lazy(() => import('../components/showcase/BlobCursor'))
const BubbleMenu = lazy(() => import('../components/showcase/BubbleMenu'))
const BounceCards = lazy(() => import('../components/showcase/BounceCards'))
const Carousel = lazy(() => import('../components/showcase/Carousel'))
const ChromaGrid = lazy(() => import('../components/showcase/ChromaGrid'))
const CircularGallery = lazy(() => import('../components/showcase/CircularGallery'))
const CircularText = lazy(() => import('../components/showcase/CircularText'))
const ClickSpark = lazy(() => import('../components/showcase/ClickSpark'))
const ColorBends = lazy(() => import('../components/showcase/ColorBends'))
const Cubes = lazy(() => import('../components/showcase/Cubes'))
const CursorGrid = lazy(() => import('../components/showcase/CursorGrid'))
const CurvedInput = lazy(() => import('../components/showcase/CurvedInput'))
const CurvedLoop = lazy(() => import('../components/showcase/CurvedLoop'))
const DarkVeil = lazy(() => import('../components/showcase/DarkVeil'))
const DecayCard = lazy(() => import('../components/showcase/DecayCard'))
const DecryptedText = lazy(() => import('../components/showcase/DecryptedText'))
const Dock = lazy(() => import('../components/showcase/Dock'))
const DomeGallery = lazy(() => import('../components/showcase/DomeGallery'))
const DotField = lazy(() => import('../components/showcase/DotField'))
const DotGrid = lazy(() => import('../components/showcase/DotGrid'))
const EchoText = lazy(() => import('../components/showcase/EchoText'))
const ElasticMesh = lazy(() => import('../components/showcase/ElasticMesh'))
const ElasticSlider = lazy(() => import('../components/showcase/ElasticSlider'))
const ElectricBorder = lazy(() => import('../components/showcase/ElectricBorder'))
const FallingText = lazy(() => import('../components/showcase/FallingText'))
const Ferrofluid = lazy(() => import('../components/showcase/FerroFluid'))
const FloatingLines = lazy(() => import('../components/showcase/FloatingLines'))
const FlowingMenu = lazy(() => import('../components/showcase/FlowingMenu'))
const FluidGlass = lazy(() => import('../components/showcase/FluidGlass'))
const FlyingPosters = lazy(() => import('../components/showcase/FlyingPosters'))
const FoldText = lazy(() => import('../components/showcase/FoldText'))
const Folder = lazy(() => import('../components/showcase/Folder'))
const FuzzyText = lazy(() => import('../components/showcase/FuzzyText'))
const Galaxy = lazy(() => import('../components/showcase/Galaxy'))
const GooeyNav = lazy(() => import('../components/showcase/GooeyNav'))

export const components: ComponentEntry[] = [
  {
    slug: 'split-reveal',
    name: 'SplitReveal',
    category: 'Text',
    tagline: 'Per-character entrance reveal',
    description:
      'Splits a line into words and characters, then animates each one up into place with a staggered delay. Good for headlines that need a first-load moment.',
    preview: SplitReveal,
    sourcePath: 'SplitReveal.tsx',
    previewBackground: 'grid',
    new: true,
    installCommand: 'npm install framer-motion',
    dependencies: ['framer-motion'],
    props: [
      { name: 'text', type: 'string', default: '""', description: 'The line to animate in.' },
      { name: 'delay', type: 'number', default: '0.03', description: 'Stagger delay between characters, in seconds.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional classes for the wrapper.' },
    ],
    usage: `import SplitReveal from './SplitReveal'

export default function Hero() {
  return <SplitReveal text="Motion that reads." />
}`,
    code: `import { motion } from 'framer-motion'

interface SplitRevealProps {
  text: string
  delay?: number
}

export default function SplitReveal({ text, delay = 0.03 }: SplitRevealProps) {
  const words = text.split(' ')

  return (
    <div className="flex flex-wrap justify-center gap-x-3 text-center">
      {words.map((word, wi) => (
        <span key={wi} className="flex overflow-hidden">
          {word.split('').map((char, ci) => (
            <motion.span
              key={ci}
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{
                duration: 0.6,
                delay: wi * 0.08 + ci * delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block font-medium"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </div>
  )
}`,
  },
  {
  slug: 'drift-wall',
  name: 'DriftWall',
  category: 'Backgrounds',
  tagline: '3D drifting image wall',
  description:
    'A 3D image wall with continuous movement, mouse parallax, depth, and interactive tiles.',
  preview: DriftWall,
    sourcePath: 'DriftWall.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'No package to install',

  dependencies: [],

  props: [
    {
      name: 'items',
      type: 'DriftWallItem[]',
      default: 'default images',
      description: 'Images displayed inside the wall.',
    },
    {
      name: 'columns',
      type: 'number',
      default: '5',
      description: 'Number of image columns.',
    },
    {
      name: 'tileWidth',
      type: 'number',
      default: '200',
      description: 'Width of each tile.',
    },
    {
      name: 'tileHeight',
      type: 'number',
      default: '132',
      description: 'Height of each tile.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '42',
      description: 'Movement speed.',
    },
    {
      name: 'direction',
      type: "'up' | 'down'",
      default: "'up'",
      description: 'Direction the columns move.',
    },
    {
      name: 'parallax',
      type: 'number',
      default: '0.6',
      description: 'Mouse-controlled 3D parallax strength.',
    },
    {
      name: 'pauseOnHover',
      type: 'boolean',
      default: 'false',
      description: 'Pause the wall while hovering.',
    },
  ],

  usage: `
<DriftWall
  columns={5}
  tileWidth={200}
  tileHeight={132}
  speed={42}
  parallax={0.6}
/>
`,

  code: `
import DriftWall from './DriftWall'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <DriftWall
        columns={5}
        tileWidth={200}
        tileHeight={132}
        speed={42}
        parallax={0.6}
      />
    </div>
  )
}
`,
},
{
  slug: 'curved-loop',
  name: 'Curved Loop',
  category: 'Text',
  tagline: 'Interactive curved marquee typography',
  description:
    'A curved scrolling text effect with continuous marquee animation, adjustable curve geometry, direction control, pointer dragging, and customizable typography.',

  preview: CurvedLoop,
    sourcePath: 'CurvedLoop.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: '',
  dependencies: [],

  props: [
    {
      name: 'marqueeText',
      type: 'string',
      default: "''",
      description:
        'The text displayed and continuously repeated along the curved path.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '2',
      description:
        'Controls the scrolling speed of the marquee text.',
    },
    {
      name: 'className',
      type: 'string',
      default: 'undefined',
      description:
        'Additional CSS classes applied to the animated text.',
    },
    {
      name: 'curveAmount',
      type: 'number',
      default: '400',
      description:
        'Controls the amount of curvature applied to the text path.',
    },
    {
      name: 'direction',
      type: "'left' | 'right'",
      default: "'left'",
      description:
        'Sets the initial direction in which the marquee text moves.',
    },
    {
      name: 'interactive',
      type: 'boolean',
      default: 'true',
      description:
        'Enables pointer dragging so the user can interactively control the marquee position and direction.',
    },
  ],

  usage: `
<CurvedLoop marqueeText="Welcome to React Bits ✦" />
`,

  code: `
import CurvedLoop from './CurvedLoop'

export default function Example() {
  return (
    <CurvedLoop
      marqueeText="Welcome to Dev Bits ✦"
      speed={2}
      curveAmount={-250}
      direction="left"
      interactive
    />
  )
}
`,
},
{
  slug: 'decay-card',
  name: 'Decay Card',
  category: 'Effects',
  tagline: 'Distorted image card with cursor-driven decay',
  description:
    'An interactive image card that uses SVG turbulence and displacement distortion to create a fluid decay effect driven by cursor movement, with customizable dimensions, image content, distortion intensity, and overlay content.',

  preview: DecayCard,
    sourcePath: 'DecayCard.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install gsap',
  dependencies: ['gsap'],

  props: [
    {
      name: 'width',
      type: 'number',
      default: '300',
      description:
        'Controls the width of the card in pixels.',
    },
    {
      name: 'height',
      type: 'number',
      default: '400',
      description:
        'Controls the height of the card in pixels.',
    },
    {
      name: 'image',
      type: 'string',
      default: "'https://picsum.photos/300/400?grayscale'",
      description:
        'Sets the image displayed inside the card.',
    },
    {
      name: 'baseFrequency',
      type: 'number',
      default: '0.015',
      description:
        'Controls the base frequency of the SVG turbulence used for the distortion effect.',
    },
    {
      name: 'numOctaves',
      type: 'number',
      default: '5',
      description:
        'Controls the number of noise octaves used by the SVG turbulence filter.',
    },
    {
      name: 'seed',
      type: 'number',
      default: '4',
      description:
        'Sets the seed used to generate the SVG turbulence pattern.',
    },
    {
      name: 'maxDisplacement',
      type: 'number',
      default: '400',
      description:
        'Controls the maximum displacement strength applied when the cursor moves quickly.',
    },
    {
      name: 'movementBound',
      type: 'number',
      default: '50',
      description:
        'Limits how far the card can translate in response to cursor movement.',
    },
    {
      name: 'children',
      type: 'ReactNode',
      default: 'undefined',
      description:
        'Content rendered as an overlay near the bottom-left of the card.',
    },
  ],

  usage: `
<DecayCard
  width={300}
  height={400}
  image="https://picsum.photos/300/400?grayscale"
  baseFrequency={0.015}
  numOctaves={5}
  seed={4}
  maxDisplacement={400}
  movementBound={50}
>
  <h2>
    Decay
    <br />
    Card
  </h2>
</DecayCard>
`,

  code: `
import DecayCard from './DecayCard'

export default function Example() {
  return (
    <DecayCard
      width={300}
      height={400}
      image="https://picsum.photos/300/400?grayscale"
      baseFrequency={0.015}
      numOctaves={5}
      seed={4}
      maxDisplacement={400}
      movementBound={50}
    >
      <h2>
        Decay
        <br />
        Card
      </h2>
    </DecayCard>
  )
}
`,
},
{
  slug: 'dot-grid',
  name: 'Dot Grid',
  category: 'Effects',
  tagline: 'Interactive magnetic dot grid',
  description:
    'A responsive canvas-based dot grid with proximity color changes, cursor-triggered inertia, click shockwaves, and elastic dot recovery powered by GSAP.',
  preview: DotGrid,
    sourcePath: 'DotGrid.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install gsap',
  dependencies: ['gsap'],
  props: [
    {
      name: 'dotSize',
      type: 'number',
      default: '16',
      description: 'Controls the size of each dot.',
    },
    {
      name: 'gap',
      type: 'number',
      default: '32',
      description: 'Controls the spacing between dots.',
    },
    {
      name: 'baseColor',
      type: 'string',
      default: "'#5227FF'",
      description: 'Sets the default color of the dots.',
    },
    {
      name: 'activeColor',
      type: 'string',
      default: "'#5227FF'",
      description: 'Sets the color applied to dots near the cursor.',
    },
    {
      name: 'proximity',
      type: 'number',
      default: '150',
      description: 'Sets the radius of the cursor proximity effect.',
    },
    {
      name: 'speedTrigger',
      type: 'number',
      default: '100',
      description: 'Sets the pointer speed required to trigger dot inertia.',
    },
    {
      name: 'shockRadius',
      type: 'number',
      default: '250',
      description: 'Sets the radius affected by a click shockwave.',
    },
    {
      name: 'shockStrength',
      type: 'number',
      default: '5',
      description: 'Controls the strength of the click shockwave.',
    },
    {
      name: 'maxSpeed',
      type: 'number',
      default: '5000',
      description: 'Limits the maximum pointer velocity used by the interaction.',
    },
    {
      name: 'resistance',
      type: 'number',
      default: '750',
      description: 'Controls the resistance applied to GSAP inertia movement.',
    },
    {
      name: 'returnDuration',
      type: 'number',
      default: '1.5',
      description: 'Controls how long dots take to elastically return to their original positions.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Adds custom classes to the outer grid container.',
    },
    {
      name: 'style',
      type: 'React.CSSProperties',
      default: 'undefined',
      description: 'Applies custom inline styles to the outer grid container.',
    },
  ],
  usage: `
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <DotGrid
    dotSize = 5,
    gap = 10,
    baseColor = '#27c2ff',
    activeColor = '#27beff',
    proximity = 80,
    speedTrigger = 100,
    shockRadius = 250,
    shockStrength = 5,
    maxSpeed = 5000,
    resistance = 750,
    returnDuration = 1.5,
    className = '',
  />
</div>
`,
  code: `
import DotGrid from './DotGrid'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <DotGrid
        dotSize = 5,
        gap = 10,
        baseColor = '#27c2ff',
        activeColor = '#27beff',
        proximity = 80,
        speedTrigger = 100,
        shockRadius = 250,
        shockStrength = 5,
        maxSpeed = 5000,
        resistance = 750,
        returnDuration = 1.5,
        className = '',
      />
    </div>
  )
}
`,
},
{
  slug: 'dot-field',
  name: 'Dot Field',
  category: 'Effects',
  tagline: 'Interactive reactive dot field',
  description:
    'A responsive canvas-based dot field that reacts to cursor movement with fluid bulging, motion, glow, sparkle, and wave effects.',
  preview: DotField,
    sourcePath: 'DotField.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: '',
  dependencies: [],
  props: [
    {
      name: 'dotRadius',
      type: 'number',
      default: '1.5',
      description: 'Controls the radius of each dot.',
    },
    {
      name: 'dotSpacing',
      type: 'number',
      default: '14',
      description: 'Controls the spacing between dots.',
    },
    {
      name: 'cursorRadius',
      type: 'number',
      default: '500',
      description: 'Sets the radius of the cursor interaction area.',
    },
    {
      name: 'cursorForce',
      type: 'number',
      default: '0.1',
      description: 'Controls the force applied to dots when bulge mode is disabled.',
    },
    {
      name: 'bulgeOnly',
      type: 'boolean',
      default: 'true',
      description: 'Makes the cursor interaction create a smooth bulging effect instead of directional movement.',
    },
    {
      name: 'bulgeStrength',
      type: 'number',
      default: '67',
      description: 'Controls the strength of the cursor-driven bulge.',
    },
    {
      name: 'glowRadius',
      type: 'number',
      default: '160',
      description: 'Controls the radius of the cursor glow.',
    },
    {
      name: 'sparkle',
      type: 'boolean',
      default: 'false',
      description: 'Adds occasional larger sparkling dots to the field.',
    },
    {
      name: 'waveAmplitude',
      type: 'number',
      default: '0',
      description: 'Controls the amplitude of the animated wave distortion.',
    },
    {
      name: 'gradientFrom',
      type: 'string',
      default: "'rgba(168, 85, 247, 0.35)'",
      description: 'Sets the starting color of the dot gradient.',
    },
    {
      name: 'gradientTo',
      type: 'string',
      default: "'rgba(180, 151, 207, 0.25)'",
      description: 'Sets the ending color of the dot gradient.',
    },
    {
      name: 'glowColor',
      type: 'string',
      default: "'#120F17'",
      description: 'Sets the color used for the cursor glow.',
    },
  ],
  usage: `
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <DotField
    dotRadius={1.5}
    dotSpacing={14}
    bulgeStrength={67}
    glowRadius={160}
    sparkle={false}
    waveAmplitude={0}
    cursorRadius={500}
    cursorForce={0.1}
    bulgeOnly
    gradientFrom="#55b9f7"
    gradientTo="#97c9cf"
    glowColor="#120F17"
  />
</div>
`,
  code: `
import DotField from './DotField'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <DotField
        dotRadius={1.5}
        dotSpacing={14}
        bulgeStrength={67}
        glowRadius={160}
        sparkle={false}
        waveAmplitude={0}
        cursorRadius={500}
        cursorForce={0.1}
        bulgeOnly
        gradientFrom="#55b9f7"
        gradientTo="#97c9cf"
        glowColor="#120F17"
      />
    </div>
  )
}
`,
},
{
  slug: 'elastic-mesh',
  name: 'Elastic Mesh',
  category: 'Effects',
  tagline: 'Interactive elastic 3D mesh',
  description:
    'A WebGL-powered elastic mesh that responds to hover and drag interactions with fluid deformation, shading, grid overlays, image textures, and spring-like motion.',
  preview: ElasticMesh,
    sourcePath: 'ElasticMesh.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install ogl',
  dependencies: ['ogl'],
  props: [
    {
      name: 'image',
      type: 'string',
      default: "''",
      description: 'Optional image texture displayed across the elastic mesh.',
    },
    {
      name: 'color1',
      type: 'string',
      default: "'#5227FF'",
      description: 'Sets the first color of the mesh gradient.',
    },
    {
      name: 'color2',
      type: 'string',
      default: "'#B19EEF'",
      description: 'Sets the second color of the mesh gradient.',
    },
    {
      name: 'highlight',
      type: 'string',
      default: "'#ffffff'",
      description: 'Sets the color used for specular highlights.',
    },
    {
      name: 'showGrid',
      type: 'boolean',
      default: 'true',
      description: 'Displays a grid overlay across the mesh.',
    },
    {
      name: 'gridDensity',
      type: 'number',
      default: '20',
      description: 'Controls the density of the grid overlay.',
    },
    {
      name: 'gridOpacity',
      type: 'number',
      default: '0.28',
      description: 'Controls the opacity of the grid overlay.',
    },
    {
      name: 'gridColor',
      type: 'string',
      default: "'#ffffff'",
      description: 'Sets the color of the grid overlay.',
    },
    {
      name: 'borderRadius',
      type: 'number',
      default: '25',
      description: 'Controls the rounded corners of the rendered mesh.',
    },
    {
      name: 'stiffness',
      type: 'number',
      default: '0.05',
      description: 'Controls how strongly the mesh returns toward its original shape.',
    },
    {
      name: 'damping',
      type: 'number',
      default: '0.2',
      description: 'Controls velocity damping during mesh deformation.',
    },
    {
      name: 'grabRadius',
      type: 'number',
      default: '0.6',
      description: 'Sets the radius of the interactive deformation area.',
    },
    {
      name: 'pull',
      type: 'number',
      default: '0.4',
      description: 'Controls the strength of the pointer pull deformation.',
    },
    {
      name: 'wobble',
      type: 'number',
      default: '5',
      description: 'Controls the amount of neighboring mesh coupling and wobble.',
    },
    {
      name: 'tilt',
      type: 'number',
      default: '14',
      description: 'Controls the 3D tilt angle of the mesh in degrees.',
    },
    {
      name: 'shading',
      type: 'number',
      default: '0.5',
      description: 'Controls the intensity of the mesh lighting and shading.',
    },
    {
      name: 'resolution',
      type: 'number',
      default: '25',
      description: 'Controls the simulation mesh resolution.',
    },
    {
      name: 'interaction',
      type: "'hover' | 'drag'",
      default: "'hover'",
      description: 'Determines whether deformation follows hovering or dragging.',
    },
    {
      name: 'enabled',
      type: 'boolean',
      default: 'true',
      description: 'Enables or disables interactive mesh deformation.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Adds custom CSS classes to the mesh container.',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      default: 'undefined',
      description: 'Applies custom inline styles to the mesh container.',
    },
  ],
  usage: `
<div style={{ width: 480, height: 320 }}>
  <ElasticMesh
    color1="#4F46E5"
    color2="#0EA5E9"
  />
</div>
`,
  code: `
import ElasticMesh from './ElasticMesh'

export default function Example() {
  return (
    <div style={{ width: 480, height: 320 }}>
      <ElasticMesh
        color1="#4F46E5"
        color2="#0EA5E9"
      />
    </div>
  )
}
`,
},
{
  slug: 'echo-text',
  name: 'Echo Text',
  category: 'Text',
  tagline: 'Layered motion echo typography',
  description:
    'Animated typography that creates layered text echoes with entrance motion, pointer interaction, directional offsets, fading, blur, and customizable easing.',
  preview: EchoText,
    sourcePath: 'EchoText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: '',
  dependencies: [],
  props: [
    {
      name: 'text',
      type: 'string',
      default: "'Motion Echo'",
      description: 'The text displayed by the component.',
    },
    {
      name: 'echoes',
      type: 'number',
      default: '12',
      description: 'Controls the number of trailing text echoes.',
    },
    {
      name: 'lag',
      type: 'number',
      default: '0.24',
      description: 'Controls the delay and responsiveness between echo layers.',
    },
    {
      name: 'offset',
      type: 'number',
      default: '36',
      description: 'Controls the maximum separation between the text layers.',
    },
    {
      name: 'direction',
      type: "'right' | 'left' | 'up' | 'down' | 'diagonal'",
      default: "'right'",
      description: 'Sets the direction of the text echo displacement.',
    },
    {
      name: 'fade',
      type: 'number',
      default: '0.72',
      description: 'Controls the opacity falloff between successive echoes.',
    },
    {
      name: 'blur',
      type: 'number',
      default: '3',
      description: 'Controls the blur applied to trailing echo layers.',
    },
    {
      name: 'tint',
      type: 'string | false',
      default: "'#7dd3fc'",
      description: 'Sets the tint color blended into the echo layers. Set to false to disable tinting.',
    },
    {
      name: 'mode',
      type: "'entrance' | 'pointer' | 'both'",
      default: "'both'",
      description: 'Controls whether the echo animation responds to entrance motion, pointer movement, or both.',
    },
    {
      name: 'cursorRadius',
      type: 'number',
      default: '320',
      description: 'Sets the radius within which pointer movement influences the text.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '900',
      description: 'Controls the duration of the entrance animation in milliseconds.',
    },
    {
      name: 'ease',
      type: "'linear' | 'ease-out' | 'ease-in-out' | 'snappy'",
      default: "'ease-out'",
      description: 'Controls the easing curve used by the entrance animation.',
    },
    {
      name: 'fontSize',
      type: 'string | number',
      default: "'clamp(3rem, 9vw, 7rem)'",
      description: 'Controls the font size of the text.',
    },
    {
      name: 'fontWeight',
      type: 'string | number',
      default: '800',
      description: 'Controls the font weight of the text.',
    },
    {
      name: 'color',
      type: 'string',
      default: "'#f8fafc'",
      description: 'Sets the primary text color.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Adds custom CSS classes to the root element.',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      default: 'undefined',
      description: 'Applies custom inline styles to the root element.',
    },
  ],
  usage: `
<EchoText
  text="BLOCK SEVEN"
  echoes={12}
  lag={0.24}
  offset={36}
  direction="right"
  fade={0.72}
  blur={3}
  tint="#7dd3fc"
  mode="both"
  cursorRadius={320}
  duration={900}
  ease="ease-out"
  fontSize="clamp(3rem, 9vw, 7rem)"
  fontWeight={800}
  color="#f8fafc"
/>
`,
  code: `
import EchoText from './EchoText'

export default function Example() {
  return (
    <EchoText
      text="BLOCK SEVEN"
      echoes={12}
      lag={0.24}
      offset={36}
      direction="right"
      fade={0.72}
      blur={3}
      tint="#7dd3fc"
      mode="both"
      cursorRadius={320}
      duration={900}
      ease="ease-out"
      fontSize="clamp(3rem, 9vw, 7rem)"
      fontWeight={800}
      color="#f8fafc"
    />
  )
}
`,
},
{
  slug: 'electric-border',
  name: 'Electric Border',
  category: 'Effects',
  tagline: 'Animated electric border wrapper',
  description:
    'A canvas-powered animated border wrapper that creates an energetic electric outline with procedural noise, glow layers, customizable color, speed, chaos, and rounded corners.',
  preview: ElectricBorder,
    sourcePath: 'ElectricBorder.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: '',
  dependencies: [],
  props: [
    {
      name: 'children',
      type: 'ReactNode',
      default: 'undefined',
      description: 'Content rendered inside the animated border.',
    },
    {
      name: 'color',
      type: 'string',
      default: "'#5227FF'",
      description: 'Sets the color of the electric border and glow effects.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '1',
      description: 'Controls the animation speed of the electric distortion.',
    },
    {
      name: 'chaos',
      type: 'number',
      default: '0.12',
      description: 'Controls the intensity of the procedural noise distortion.',
    },
    {
      name: 'borderRadius',
      type: 'number',
      default: '24',
      description: 'Controls the radius of the rounded border.',
    },
    {
      name: 'className',
      type: 'string',
      default: 'undefined',
      description: 'Adds custom CSS classes to the border wrapper.',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      default: 'undefined',
      description: 'Applies custom inline styles to the border wrapper.',
    },
  ],
  usage: `
<ElectricBorder
  color="#7df9ff"
  speed={1}
  chaos={0.12}
  borderRadius={16}
>
  <div>
    <p style={{ margin: '6px 0 0', opacity: 0.8 }}>
      A glowing, animated border wrapper.
    </p>
  </div>
</ElectricBorder>
`,
  code: `
import ElectricBorder from './ElectricBorder'

export default function Example() {
  return (
    <ElectricBorder
      color="#7df9ff"
      speed={1}
      chaos={0.12}
      borderRadius={16}
    >
      <div>
        <p style={{ margin: '6px 0 0', opacity: 0.8 }}>
          A glowing, animated border wrapper.
        </p>
      </div>
    </ElectricBorder>
  )
}
`,
},
{
  slug: 'elastic-slider',
  name: 'Elastic Slider',
  category: 'Input',
  tagline: 'Elastic interactive range slider',
  description:
    'A responsive range slider with elastic drag physics, overflow resistance, animated icons, optional stepping, and smooth Motion-powered feedback.',
  preview: ElasticSlider,
    sourcePath: 'ElasticSlider.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install motion',
  dependencies: ['motion'],
  props: [
    {
      name: 'defaultValue',
      type: 'number',
      default: '50',
      description: 'Sets the initial slider value.',
    },
    {
      name: 'startingValue',
      type: 'number',
      default: '0',
      description: 'Sets the minimum value of the slider range.',
    },
    {
      name: 'maxValue',
      type: 'number',
      default: '100',
      description: 'Sets the maximum value of the slider range.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Adds custom classes to the slider wrapper.',
    },
    {
      name: 'isStepped',
      type: 'boolean',
      default: 'false',
      description: 'Enables snapping the slider value to defined step intervals.',
    },
    {
      name: 'stepSize',
      type: 'number',
      default: '1',
      description: 'Sets the interval used when stepped mode is enabled.',
    },
    {
      name: 'leftIcon',
      type: 'React.ReactNode',
      default: '<>-</>',
      description: 'Content displayed on the left side of the slider.',
    },
    {
      name: 'rightIcon',
      type: 'React.ReactNode',
      default: '<>+</>',
      description: 'Content displayed on the right side of the slider.',
    },
  ],
  usage: `
<ElasticSlider
  leftIcon={<>-</>}
  rightIcon={<>+</>}
  startingValue={0}
  defaultValue={50}
  maxValue={100}
  isStepped={false}
  stepSize={10}
/>
`,
  code: `
import ElasticSlider from './ElasticSlider'

export default function Example() {
  return (
    <ElasticSlider
      leftIcon={<>-</>}
      rightIcon={<>+</>}
      startingValue={0}
      defaultValue={50}
      maxValue={100}
      isStepped={false}
      stepSize={10}
    />
  )
}
`,
},
{
  slug: 'dark-veil',
  name: 'Dark Veil',
  category: 'Backgrounds',
  tagline: 'Animated generative shader background',
  description:
    'A GPU-powered generative background effect using OGL shaders with animated color fields, hue shifting, noise, scanlines, warping, adjustable resolution, and light mode support.',

  preview: DarkVeil,
    sourcePath: 'DarkVeil.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',
  dependencies: ['ogl'],

  props: [
    {
      name: 'hueShift',
      type: 'number',
      default: '0',
      description:
        'Controls the hue rotation applied to the generated shader colors.',
    },
    {
      name: 'noiseIntensity',
      type: 'number',
      default: '0',
      description:
        'Controls the intensity of animated visual noise.',
    },
    {
      name: 'scanlineIntensity',
      type: 'number',
      default: '0',
      description:
        'Controls the intensity of the horizontal scanline effect.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.5',
      description:
        'Controls the animation speed of the shader.',
    },
    {
      name: 'scanlineFrequency',
      type: 'number',
      default: '0',
      description:
        'Controls the frequency of the horizontal scanlines.',
    },
    {
      name: 'warpAmount',
      type: 'number',
      default: '0',
      description:
        'Controls the amount of animated distortion applied to the shader.',
    },
    {
      name: 'resolutionScale',
      type: 'number',
      default: '1',
      description:
        'Controls the rendering resolution relative to the container size.',
    },
    {
      name: 'lightMode',
      type: 'boolean',
      default: 'false',
      description:
        'Switches the shader into a brighter light-mode color treatment.',
    },
  ],

  usage: `
<DarkVeil
  hueShift={0}
  noiseIntensity={0}
  scanlineIntensity={0}
  speed={0.5}
  scanlineFrequency={0}
  warpAmount={0}
/>
`,

  code: `
import DarkVeil from './DarkVeil'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <DarkVeil
        hueShift={0}
        noiseIntensity={0}
        scanlineIntensity={0}
        speed={0.5}
        scanlineFrequency={0}
        warpAmount={0}
      />
    </div>
  )
}
`,
},
{
  slug: 'blur-text',
  name: 'BlurText',
  category: 'Effects',
  tagline: 'Blurred text reveal animation',
  description:
    'A motion-powered text reveal that animates words or individual letters from a blurred, offset state into sharp focus when the text enters the viewport.',
  preview: BlurText,
    sourcePath: 'BlurText.tsx',
  previewBackground: 'dark',
  previewFill: false,
  new: true,

  installCommand: 'npm install motion',

  dependencies: ['motion'],

  props: [
    {
      name: 'text',
      type: 'string',
      default: "''",
      description: 'Text displayed and animated by the component.',
    },
    {
      name: 'delay',
      type: 'number',
      default: '200',
      description: 'Delay in milliseconds between each animated word or letter.',
    },
    {
      name: 'animateBy',
      type: "'words' | 'letters'",
      default: "'words'",
      description: 'Controls whether the animation is applied to words or individual letters.',
    },
    {
      name: 'direction',
      type: "'top' | 'bottom'",
      default: "'top'",
      description: 'Controls the direction from which the text enters.',
    },
    {
      name: 'threshold',
      type: 'number',
      default: '0.1',
      description: 'IntersectionObserver visibility threshold that triggers the animation.',
    },
    {
      name: 'rootMargin',
      type: 'string',
      default: "'0px'",
      description: 'Margin around the viewport used by the IntersectionObserver.',
    },
    {
      name: 'animationFrom',
      type: 'Record<string, string | number>',
      default: 'undefined',
      description: 'Custom initial animation properties.',
    },
    {
      name: 'animationTo',
      type: 'Array<Record<string, string | number>>',
      default: 'undefined',
      description: 'Custom animation keyframe steps.',
    },
    {
      name: 'easing',
      type: 'Easing | Easing[]',
      default: '(t) => t',
      description: 'Easing function used throughout the text animation.',
    },
    {
      name: 'stepDuration',
      type: 'number',
      default: '0.35',
      description: 'Duration in seconds for each animation step.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to the text container.',
    },
    {
      name: 'onAnimationComplete',
      type: '() => void',
      default: 'undefined',
      description: 'Callback fired when the final word or letter finishes animating.',
    },
  ],

  usage: `
<BlurText
  text="Build something extraordinary."
  animateBy="words"
  direction="top"
  delay={120}
  stepDuration={0.35}
/>
`,

  code: `
import BlurText from './BlurText'

export default function Example() {
  return (
    <div className="flex min-h-[300px] w-full items-center justify-center">
      <BlurText
        text="Build something extraordinary."
        animateBy="words"
        direction="top"
        delay={120}
        stepDuration={0.35}
      />
    </div>
  )
}
`,
},
{
  slug: 'dome-gallery',
  name: 'Dome Gallery',
  category: 'Galleries',
  tagline: 'Interactive 3D image dome',
  description:
    'A draggable 3D dome gallery that arranges images around a spherical surface with smooth inertia, grayscale styling, click-to-enlarge transitions, responsive sizing, and touch support.',

  preview: DomeGallery,
    sourcePath: 'DomeGallery.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install @use-gesture/react',
  dependencies: ['@use-gesture/react'],

  props: [
    {
      name: 'images',
      type: 'ImageItem[]',
      default: 'DEFAULT_IMAGES',
      description:
        'Defines the images displayed across the 3D dome. Each item can be an image URL or an object containing src and alt text.',
    },
    {
      name: 'fit',
      type: 'number',
      default: '0.5',
      description:
        'Controls how much of the available viewport is used when calculating the dome radius.',
    },
    {
      name: 'fitBasis',
      type: "'auto' | 'min' | 'max' | 'width' | 'height'",
      default: "'auto'",
      description:
        'Determines which viewport dimension is used as the basis for calculating the dome size.',
    },
    {
      name: 'minRadius',
      type: 'number',
      default: '600',
      description:
        'Sets the minimum radius of the 3D dome.',
    },
    {
      name: 'maxRadius',
      type: 'number',
      default: 'Infinity',
      description:
        'Sets the maximum radius of the 3D dome.',
    },
    {
      name: 'padFactor',
      type: 'number',
      default: '0.25',
      description:
        'Controls the responsive padding around the gallery viewer.',
    },
    {
      name: 'overlayBlurColor',
      type: 'string',
      default: "'#120F17'",
      description:
        'Sets the background and edge overlay color used around the dome.',
    },
    {
      name: 'maxVerticalRotationDeg',
      type: 'number',
      default: '5',
      description:
        'Limits the maximum vertical rotation angle during dragging.',
    },
    {
      name: 'dragSensitivity',
      type: 'number',
      default: '20',
      description:
        'Controls how much pointer movement is required to rotate the dome.',
    },
    {
      name: 'enlargeTransitionMs',
      type: 'number',
      default: '300',
      description:
        'Controls the duration of the image enlargement and closing transitions in milliseconds.',
    },
    {
      name: 'segments',
      type: 'number',
      default: '35',
      description:
        'Controls the number of horizontal and vertical segments used to construct the dome.',
    },
    {
      name: 'dragDampening',
      type: 'number',
      default: '2',
      description:
        'Controls the amount of inertia and friction applied after dragging ends.',
    },
    {
      name: 'openedImageWidth',
      type: 'string',
      default: "'400px'",
      description:
        'Sets the width of the enlarged image viewer.',
    },
    {
      name: 'openedImageHeight',
      type: 'string',
      default: "'400px'",
      description:
        'Sets the height of the enlarged image viewer.',
    },
    {
      name: 'imageBorderRadius',
      type: 'string',
      default: "'30px'",
      description:
        'Controls the border radius of images displayed inside the dome.',
    },
    {
      name: 'openedImageBorderRadius',
      type: 'string',
      default: "'30px'",
      description:
        'Controls the border radius of the enlarged image viewer.',
    },
    {
      name: 'grayscale',
      type: 'boolean',
      default: 'true',
      description:
        'Applies a grayscale filter to gallery images and enlarged previews.',
    },
  ],

  usage: `
<DomeGallery
  fit={0.8}
  minRadius={600}
  maxVerticalRotationDeg={0}
  segments={34}
  dragDampening={2}
  grayscale
/>
`,

  code: `
import DomeGallery from './DomeGallery'

export default function Example() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
      }}
    >
      <DomeGallery
        fit={0.8}
        minRadius={600}
        maxVerticalRotationDeg={0}
        segments={34}
        dragDampening={2}
        grayscale
      />
    </div>
  )
}
`,
},
{
  slug: 'dock',
  name: 'Dock',
  category: 'Tabs',
  tagline: 'Interactive magnifying navigation dock',
  description:
    'A responsive application dock with smooth spring-based magnification, hover labels, keyboard interaction, and customizable sizing and animation settings.',

  preview: Dock,
    sourcePath: 'Dock.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install motion',
  dependencies: ['motion'],

  props: [
    {
      name: 'items',
      type: 'DockItemData[]',
      default: 'undefined',
      description:
        'Defines the dock items, including their icons, labels, click handlers, and optional custom classes.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'Additional CSS classes applied to the dock container.',
    },
    {
      name: 'distance',
      type: 'number',
      default: '200',
      description:
        'Controls the horizontal distance over which the magnification effect is applied around the pointer.',
    },
    {
      name: 'panelHeight',
      type: 'number',
      default: '68',
      description:
        'Controls the height of the dock panel.',
    },
    {
      name: 'baseItemSize',
      type: 'number',
      default: '50',
      description:
        'Controls the default width and height of each dock item.',
    },
    {
      name: 'dockHeight',
      type: 'number',
      default: '256',
      description:
        'Controls the maximum height available to the dock during hover interaction.',
    },
    {
      name: 'magnification',
      type: 'number',
      default: '70',
      description:
        'Controls the maximum size a dock item reaches when the pointer is near it.',
    },
    {
      name: 'spring',
      type: 'SpringOptions',
      default: '{ mass: 0.1, stiffness: 150, damping: 12 }',
      description:
        'Configures the Motion spring animation used for dock and item resizing.',
    },
  ],

  usage: `
const items = [
  {
    icon: <VscHome size={18} />,
    label: 'Home',
    onClick: () => alert('Home!')
  },
  {
    icon: <VscArchive size={18} />,
    label: 'Archive',
    onClick: () => alert('Archive!')
  },
  {
    icon: <VscAccount size={18} />,
    label: 'Profile',
    onClick: () => alert('Profile!')
  },
  {
    icon: <VscSettingsGear size={18} />,
    label: 'Settings',
    onClick: () => alert('Settings!')
  }
]

<Dock
  items={items}
  panelHeight={68}
  baseItemSize={50}
  magnification={70}
/>
`,

  code: `
import Dock from './Dock'
import {
  VscHome,
  VscArchive,
  VscAccount,
  VscSettingsGear
} from 'react-icons/vsc'

export default function Example() {
  const items = [
    {
      icon: <VscHome size={18} />,
      label: 'Home',
      onClick: () => alert('Home!')
    },
    {
      icon: <VscArchive size={18} />,
      label: 'Archive',
      onClick: () => alert('Archive!')
    },
    {
      icon: <VscAccount size={18} />,
      label: 'Profile',
      onClick: () => alert('Profile!')
    },
    {
      icon: <VscSettingsGear size={18} />,
      label: 'Settings',
      onClick: () => alert('Settings!')
    }
  ]

  return (
    <Dock
      items={items}
      panelHeight={68}
      baseItemSize={50}
      magnification={70}
    />
  )
}
`,
},
{
  slug: 'falling-text',
  name: 'Falling Text',
  category: 'Animations',
  tagline: 'Physics-driven falling typography',
  description:
    'An interactive physics-based text animation that turns individual words into falling bodies with gravity, collisions, mouse interaction, and configurable trigger behavior powered by Matter.js.',
  preview: FallingText,
    sourcePath: 'FallingText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install matter-js / pnpm add matter-js',
  dependencies: ['matter-js'],
  props: [
    {
      name: 'text',
      type: 'string',
      default: "Nairobi",
      description: 'The text that is split into individual physics-driven words.',
    },
    {
      name: 'highlightWords',
      type: 'string[]',
      default: '[]',
      description: 'Words or prefixes that receive the highlighted text styling.',
    },
    {
      name: 'trigger',
      type: "'auto' | 'scroll' | 'click' | 'hover'",
      default: "'auto'",
      description: 'Determines when the falling text physics effect starts.',
    },
    {
      name: 'backgroundColor',
      type: 'string',
      default: "'transparent'",
      description: 'Sets the Matter.js canvas background color.',
    },
    {
      name: 'wireframes',
      type: 'boolean',
      default: 'false',
      description: 'Enables Matter.js physics wireframes for debugging.',
    },
    {
      name: 'gravity',
      type: 'number',
      default: '1',
      description: 'Controls the vertical gravity applied to the falling words.',
    },
    {
      name: 'mouseConstraintStiffness',
      type: 'number',
      default: '0.2',
      description: 'Controls how strongly the mouse constraint interacts with the falling words.',
    },
    {
      name: 'fontSize',
      type: 'string',
      default: "'1rem'",
      description: 'Sets the font size of the rendered text.',
    },
  ],
  usage: `
<FallingText
  text="React Bits is a library of animated and interactive React components designed to streamline UI development and simplify your workflow."
  highlightWords={[
    'React',
    'Bits',
    'animated',
    'components',
    'simplify',
  ]}
  trigger="hover"
  backgroundColor="transparent"
  wireframes={false}
  gravity={0.56}
  fontSize="2rem"
  mouseConstraintStiffness={0.9}
/>
`,
  code: `
import FallingText from './FallingText'

export default function Example() {
  return (
    <div style={{ width: '100%', height: '400px' }}>
      <FallingText
        text="React Bits is a library of animated and interactive React components designed to streamline UI development and simplify your workflow."
        highlightWords={[
          'React',
          'Bits',
          'animated',
          'components',
          'simplify',
        ]}
        trigger="hover"
        backgroundColor="transparent"
        wireframes={false}
        gravity={0.56}
        fontSize="2rem"
        mouseConstraintStiffness={0.9}
      />
    </div>
  )
}
`,
},
{
  slug: 'decrypted-text',
  name: 'Decrypted Text',
  category: 'Text',
  tagline: 'Animated text decryption effect',
  description:
    'An interactive text animation that scrambles and progressively reveals characters with configurable speed, reveal direction, character sets, sequential animation, and multiple interaction triggers.',

  preview: DecryptedText,
    sourcePath: 'DecryptedText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install motion',
  dependencies: ['motion'],

  props: [
    {
      name: 'text',
      type: 'string',
      default: 'undefined',
      description:
        'The text that is displayed and animated by the component.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '50',
      description:
        'Controls the interval speed of the decryption animation in milliseconds.',
    },
    {
      name: 'maxIterations',
      type: 'number',
      default: '10',
      description:
        'Controls the maximum number of scrambling iterations for non-sequential animations.',
    },
    {
      name: 'sequential',
      type: 'boolean',
      default: 'false',
      description:
        'Reveals or encrypts characters progressively instead of scrambling the entire string at once.',
    },
    {
      name: 'revealDirection',
      type: "'start' | 'end' | 'center'",
      default: "'start'",
      description:
        'Controls the direction in which characters are progressively revealed.',
    },
    {
      name: 'useOriginalCharsOnly',
      type: 'boolean',
      default: 'false',
      description:
        'Limits encrypted characters to characters already present in the original text.',
    },
    {
      name: 'characters',
      type: 'string',
      default: "'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+'",
      description:
        'Defines the character set used while the text is encrypted.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'CSS classes applied to characters after they have been revealed.',
    },
    {
      name: 'encryptedClassName',
      type: 'string',
      default: "''",
      description:
        'CSS classes applied to characters while they are encrypted.',
    },
    {
      name: 'parentClassName',
      type: 'string',
      default: "''",
      description:
        'CSS classes applied to the outer text container.',
    },
    {
      name: 'animateOn',
      type: "'view' | 'hover' | 'inViewHover' | 'click'",
      default: "'hover'",
      description:
        'Controls which interaction triggers the decryption animation.',
    },
    {
      name: 'clickMode',
      type: "'once' | 'toggle'",
      default: "'once'",
      description:
        'Controls click behavior when animateOn is set to click.',
    },
  ],

  usage: `
<DecryptedText
  text="Hover me!"
  speed={50}
  maxIterations={10}
  sequential
  revealDirection="start"
  animateOn="hover"
/>
`,

  code: `
import DecryptedText from './DecryptedText'

export default function Example() {
  return (
    <DecryptedText
      text="Hover me!"
      speed={50}
      maxIterations={10}
      sequential
      revealDirection="start"
      animateOn="hover"
    />
  )
}
`,
},
{
  slug: 'floating-lines',
  name: 'Floating Lines',
  category: 'Backgrounds',
  tagline: 'Interactive animated wave lines',
  description:
    'A WebGL shader background featuring flowing wave lines with configurable wave groups, gradients, cursor bending, parallax movement, animation speed, and light or dark rendering modes.',
  preview: FloatingLines,
    sourcePath: 'FloatingLines.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install three',
  dependencies: ['three'],
  props: [
    {
      name: 'linesGradient',
      type: 'string[]',
      default: 'undefined',
      description: 'Defines the color gradient stops used across the animated lines.',
    },
    {
      name: 'enabledWaves',
      type: "Array<'top' | 'middle' | 'bottom'>",
      default: "['top', 'middle', 'bottom']",
      description: 'Controls which wave groups are rendered.',
    },
    {
      name: 'lineCount',
      type: 'number | number[]',
      default: '[6]',
      description: 'Sets the number of lines. A number applies the same count to every enabled wave, while an array configures each wave separately.',
    },
    {
      name: 'lineDistance',
      type: 'number | number[]',
      default: '[5]',
      description: 'Controls the spacing between lines. A number applies the same distance to every enabled wave, while an array configures each wave separately.',
    },
    {
      name: 'topWavePosition',
      type: 'WavePosition',
      default: 'undefined',
      description: 'Controls the position and rotation of the top wave group.',
    },
    {
      name: 'middleWavePosition',
      type: 'WavePosition',
      default: 'undefined',
      description: 'Controls the position and rotation of the middle wave group.',
    },
    {
      name: 'bottomWavePosition',
      type: 'WavePosition',
      default: "{ x: 2.0, y: -0.7, rotate: -1 }",
      description: 'Controls the position and rotation of the bottom wave group.',
    },
    {
      name: 'animationSpeed',
      type: 'number',
      default: '1',
      description: 'Controls the speed of the animated wave movement.',
    },
    {
      name: 'interactive',
      type: 'boolean',
      default: 'true',
      description: 'Enables cursor-based bending of the wave lines.',
    },
    {
      name: 'bendRadius',
      type: 'number',
      default: '5.0',
      description: 'Controls the radial falloff of the cursor bending effect.',
    },
    {
      name: 'bendStrength',
      type: 'number',
      default: '-0.5',
      description: 'Controls the strength and direction of cursor-induced wave bending.',
    },
    {
      name: 'mouseDamping',
      type: 'number',
      default: '0.05',
      description: 'Controls the smoothness of mouse and interaction movement.',
    },
    {
      name: 'parallax',
      type: 'boolean',
      default: 'true',
      description: 'Enables cursor-driven parallax movement of the background.',
    },
    {
      name: 'parallaxStrength',
      type: 'number',
      default: '0.2',
      description: 'Controls the intensity of the parallax movement.',
    },
    {
      name: 'mixBlendMode',
      type: "React.CSSProperties['mixBlendMode']",
      default: "'screen'",
      description: 'Sets the CSS blend mode applied to the rendered background.',
    },
    {
      name: 'backgroundColor',
      type: 'string',
      default: "'#000000'",
      description: 'Sets the background color used by the component.',
    },
    {
      name: 'lightMode',
      type: 'boolean',
      default: 'false',
      description: 'Switches the shader rendering into light mode.',
    },
  ],
  usage: `
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <FloatingLines
    enabledWaves={['top', 'middle', 'bottom']}
    lineCount={8}
    lineDistance={8}
    bendRadius={8}
    bendStrength={-2}
    interactive
    parallax
    animationSpeed={1}
    linesGradient={[
      '#45ddf5',
      '#6f6f6f',
      '#6a6a6a',
    ]}
  />
</div>
`,
  code: `
import FloatingLines from './FloatingLines'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <FloatingLines
        enabledWaves={['top', 'middle', 'bottom']}
        lineCount={8}
        lineDistance={8}
        bendRadius={8}
        bendStrength={-2}
        interactive
        parallax
        animationSpeed={1}
        linesGradient={[
          '#45ddf5',
          '#6f6f6f',
          '#6a6a6a',
        ]}
      />
    </div>
  )
}
`,
},
{
  slug: 'ferrofluid',
  name: 'Ferrofluid',
  category: 'Backgrounds',
  tagline: 'Interactive fluid shader background',
  description:
    'A WebGL-powered ferrofluid background with flowing shader motion, configurable color palettes, turbulence, glow, shimmer, directional flow, and interactive mouse distortion.',
  preview: Ferrofluid,
    sourcePath: 'FerroFluid.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install ogl',
  dependencies: ['ogl'],
  props: [
    {
      name: 'className',
      type: 'string',
      default: 'undefined',
      description: 'Adds custom CSS classes to the ferrofluid container.',
    },
    {
      name: 'dpr',
      type: 'number',
      default: 'undefined',
      description: 'Sets the device pixel ratio used by the WebGL renderer.',
    },
    {
      name: 'paused',
      type: 'boolean',
      default: 'false',
      description: 'Pauses the ferrofluid rendering animation.',
    },
    {
      name: 'colors',
      type: 'string[]',
      default: "['#ffffff', '#ffffff', '#ffffff']",
      description: 'Defines the color palette used by the ferrofluid shader.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.5',
      description: 'Controls the speed of the fluid animation.',
    },
    {
      name: 'scale',
      type: 'number',
      default: '1.6',
      description: 'Controls the overall scale of the fluid pattern.',
    },
    {
      name: 'turbulence',
      type: 'number',
      default: '1',
      description: 'Controls the amount of procedural turbulence in the fluid.',
    },
    {
      name: 'fluidity',
      type: 'number',
      default: '0.1',
      description: 'Controls the smoothness of the fluid shape blending.',
    },
    {
      name: 'rimWidth',
      type: 'number',
      default: '0.2',
      description: 'Controls the width of the illuminated fluid edges.',
    },
    {
      name: 'sharpness',
      type: 'number',
      default: '2.5',
      description: 'Controls the sharpness of the fluid highlights.',
    },
    {
      name: 'shimmer',
      type: 'number',
      default: '1.5',
      description: 'Controls the animated shimmer across the fluid surface.',
    },
    {
      name: 'glow',
      type: 'number',
      default: '2',
      description: 'Controls the intensity of the fluid glow.',
    },
    {
      name: 'flowDirection',
      type: "'up' | 'down' | 'left' | 'right'",
      default: "'down'",
      description: 'Sets the direction in which the fluid pattern flows.',
    },
    {
      name: 'opacity',
      type: 'number',
      default: '1',
      description: 'Controls the overall opacity of the rendered fluid.',
    },
    {
      name: 'mouseInteraction',
      type: 'boolean',
      default: 'true',
      description: 'Enables or disables mouse interaction with the fluid.',
    },
    {
      name: 'mouseStrength',
      type: 'number',
      default: '1',
      description: 'Controls the strength of the mouse interaction.',
    },
    {
      name: 'mouseRadius',
      type: 'number',
      default: '0.35',
      description: 'Controls the radius of the mouse interaction area.',
    },
    {
      name: 'mouseDampening',
      type: 'number',
      default: '0.15',
      description: 'Controls how smoothly the fluid follows mouse movement.',
    },
    {
      name: 'mixBlendMode',
      type: 'string',
      default: 'undefined',
      description: 'Sets the CSS mix-blend-mode used by the fluid container.',
    },
  ],
  usage: `
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Ferrofluid
    colors={['#ffffff', '#ffffff', '#ffffff']}
    speed={0.5}
    scale={1.6}
    turbulence={1}
    fluidity={0.1}
    rimWidth={0.2}
    sharpness={2.5}
    shimmer={1.5}
    glow={2}
    flowDirection="down"
    opacity={1}
    mouseInteraction
    mouseStrength={1}
    mouseRadius={0.35}
  />
</div>
`,
  code: `
import Ferrofluid from './Ferrofluid'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <Ferrofluid
        colors={['#ffffff', '#ffffff', '#ffffff']}
        speed={0.5}
        scale={1.6}
        turbulence={1}
        fluidity={0.1}
        rimWidth={0.2}
        sharpness={2.5}
        shimmer={1.5}
        glow={2}
        flowDirection="down"
        opacity={1}
        mouseInteraction
        mouseStrength={1}
        mouseRadius={0.35}
      />
    </div>
  )
}
`,
},
  {
    slug: 'shimmer-text',
    name: 'ShimmerText',
    category: 'Text',
    tagline: 'Looping gradient sweep across type',
    description:
      'A pure-CSS keyframe animation sweeps a light gradient across the text fill. Cheap to run and works on any string, including dynamic content.',
    preview: ShimmerText,
    sourcePath: 'ShimmerText.tsx',
    previewBackground: 'plain',
    installCommand: 'npm install clsx',
    dependencies: [],
    props: [
      { name: 'children', type: 'ReactNode', default: '—', description: 'Text content to render.' },
      { name: 'speed', type: 'number', default: '3.2', description: 'Duration of one sweep, in seconds.' },
    ],
    usage: `import ShimmerText from './ShimmerText'

<ShimmerText>Built different.</ShimmerText>`,
    code: `interface ShimmerTextProps {
  children: React.ReactNode
  speed?: number
}

export default function ShimmerText({ children, speed = 3.2 }: ShimmerTextProps) {
  return (
    <p
      className="bg-clip-text font-semibold text-transparent"
      style={{
        backgroundImage:
          'linear-gradient(110deg, #4b4b58 30%, #ffffff 45%, #4b4b58 60%)',
        backgroundSize: '250% 100%',
        animation: \`shimmer-sweep \${speed}s linear infinite\`,
      }}
    >
      {children}
      <style>{\`
        @keyframes shimmer-sweep {
          0% { background-position: 200% 0; }
          100% { background-position: -100% 0; }
        }
      \`}</style>
    </p>
  )
}`,
  },
  {
  slug: 'blob-cursor',
  name: 'BlobCursor',
  category: 'Effects',
  tagline: 'Interactive trailing blob cursor',
  description:
    'A customizable cursor-following blob effect with smooth GSAP trails, configurable shapes, sizes, opacity, shadows, inner highlights, SVG filters, and responsive motion easing.',
  preview: BlobCursor,
    sourcePath: 'BlobCursor.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install gsap',
  dependencies: ['gsap'],
  props: [
    {
      name: 'blobType',
      type: "'circle' | 'square'",
      default: "'circle'",
      description: 'Controls the shape of the cursor blobs.'
    },
    {
      name: 'fillColor',
      type: 'string',
      default: "'#5227FF'",
      description: 'Background color applied to each blob.'
    },
    {
      name: 'trailCount',
      type: 'number',
      default: '3',
      description: 'Number of blobs rendered in the cursor trail.'
    },
    {
      name: 'sizes',
      type: 'number[]',
      default: '[60, 125, 75]',
      description: 'Size in pixels for each blob in the trail.'
    },
    {
      name: 'innerSizes',
      type: 'number[]',
      default: '[20, 35, 25]',
      description: 'Size in pixels of the inner highlight for each blob.'
    },
    {
      name: 'innerColor',
      type: 'string',
      default: "'rgba(255,255,255,0.8)'",
      description: 'Color of the inner highlight inside each blob.'
    },
    {
      name: 'opacities',
      type: 'number[]',
      default: '[0.6, 0.6, 0.6]',
      description: 'Opacity values applied to each blob.'
    },
    {
      name: 'shadowColor',
      type: 'string',
      default: "'rgba(0,0,0,0.75)'",
      description: 'Color of the shadow rendered behind the blobs.'
    },
    {
      name: 'shadowBlur',
      type: 'number',
      default: '5',
      description: 'Blur radius of the blob shadows.'
    },
    {
      name: 'shadowOffsetX',
      type: 'number',
      default: '10',
      description: 'Horizontal shadow offset in pixels.'
    },
    {
      name: 'shadowOffsetY',
      type: 'number',
      default: '10',
      description: 'Vertical shadow offset in pixels.'
    },
    {
      name: 'filterId',
      type: 'string',
      default: "'blob'",
      description: 'ID used by the SVG blob filter.'
    },
    {
      name: 'filterStdDeviation',
      type: 'number',
      default: '30',
      description: 'Gaussian blur amount used by the SVG filter.'
    },
    {
      name: 'filterColorMatrixValues',
      type: 'string',
      default:
        "'1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 35 -10'",
      description: 'SVG color matrix values controlling the blob merging effect.'
    },
    {
      name: 'useFilter',
      type: 'boolean',
      default: 'true',
      description: 'Enables or disables the SVG filter that creates the blob-like merging effect.'
    },
    {
      name: 'fastDuration',
      type: 'number',
      default: '0.1',
      description: 'GSAP animation duration in seconds for the leading blob.'
    },
    {
      name: 'slowDuration',
      type: 'number',
      default: '0.5',
      description: 'GSAP animation duration in seconds for trailing blobs.'
    },
    {
      name: 'fastEase',
      type: 'string',
      default: "'power3.out'",
      description: 'GSAP easing function used by the leading blob.'
    },
    {
      name: 'slowEase',
      type: 'string',
      default: "'power1.out'",
      description: 'GSAP easing function used by the trailing blobs.'
    },
    {
      name: 'zIndex',
      type: 'number',
      default: '100',
      description: 'Controls the stacking order of the cursor effect.'
    }
  ],
  usage: `
<BlobCursor
  blobType="circle"
  fillColor="#5227FF"
  trailCount={3}
  sizes={[60, 125, 75]}
  innerSizes={[20, 35, 25]}
  innerColor="rgba(255,255,255,0.8)"
  opacities={[0.6, 0.6, 0.6]}
  useFilter
  fastDuration={0.1}
  slowDuration={0.5}
/>
  `,
  code: `
import BlobCursor from './BlobCursor'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <BlobCursor
        blobType="circle"
        fillColor="#5227FF"
        trailCount={3}
        sizes={[60, 125, 75]}
        innerSizes={[20, 35, 25]}
        innerColor="rgba(255,255,255,0.8)"
        opacities={[0.6, 0.6, 0.6]}
        useFilter
        fastDuration={0.1}
        slowDuration={0.5}
      />
    </div>
  )
}
  `,
},
{
  slug: 'flowing-menu',
  name: 'Flowing Menu',
  category: 'Navigation',
  tagline: 'Interactive flowing marquee menu',
  description:
    'A full-height interactive menu with edge-aware hover transitions, continuously scrolling marquee content, image accents, customizable colors, borders, and GSAP-powered motion.',
  preview: FlowingMenu,
    sourcePath: 'FlowingMenu.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install gsap',
  dependencies: ['gsap'],
  props: [
    {
      name: 'items',
      type: 'MenuItemData[]',
      default: '[]',
      description:
        'Defines the menu items, including their destination links, display text, and marquee images.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '15',
      description:
        'Controls the duration of the continuous marquee animation.',
    },
    {
      name: 'textColor',
      type: 'string',
      default: "'#fff'",
      description:
        'Sets the color of the primary menu text.',
    },
    {
      name: 'bgColor',
      type: 'string',
      default: "'#120F17'",
      description:
        'Sets the background color of the menu container.',
    },
    {
      name: 'marqueeBgColor',
      type: 'string',
      default: "'#fff'",
      description:
        'Sets the background color of the animated marquee layer.',
    },
    {
      name: 'marqueeTextColor',
      type: 'string',
      default: "'#120F17'",
      description:
        'Sets the color of the text displayed inside the marquee.',
    },
    {
      name: 'borderColor',
      type: 'string',
      default: "'#fff'",
      description:
        'Sets the color of the borders separating menu items.',
    },
  ],
  usage: `
<div style={{ height: '600px', position: 'relative' }}>
  <FlowingMenu
    items={[
      {
        link: '#',
        text: 'Mojave',
        image:
          'https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=600&h=400&fit=crop&sat=-100&auto=format',
      },
      {
        link: '#',
        text: 'Sonoma',
        image:
          'https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=600&h=400&fit=crop&sat=-100&auto=format',
      },
      {
        link: '#',
        text: 'Monterey',
        image:
          'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=600&h=400&fit=crop&sat=-100&auto=format',
      },
      {
        link: '#',
        text: 'Sequoia',
        image:
          'https://images.unsplash.com/photo-1781242629922-6f39cc3671cd?q=80&w=600&h=400&fit=crop&sat=-100&auto=format',
      },
    ]}
    speed={15}
    textColor="#ffffff"
    bgColor="#120F17"
    marqueeBgColor="#ffffff"
    marqueeTextColor="#120F17"
    borderColor="#ffffff"
  />
</div>
`,
  code: `
import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface MenuItemData {
  link: string;
  text: string;
  image: string;
}

interface FlowingMenuProps {
  items?: MenuItemData[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
}

interface MenuItemProps extends MenuItemData {
  speed: number;
  textColor: string;
  marqueeBgColor: string;
  marqueeTextColor: string;
  borderColor: string;
  isFirst: boolean;
}


const demoItems = [
  { link: '#', text: 'Mojave', image: 'https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { link: '#', text: 'Sonoma', image: 'https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { link: '#', text: 'Monterey', image: 'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { link: '#', text: 'Sequoia', image: 'https://images.unsplash.com/photo-1781242629922-6f39cc3671cd?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' }
];

const FlowingMenu: React.FC<FlowingMenuProps> = ({
  items = [demoItems],
  speed = 15,
  textColor = '#fff',
  bgColor = '#120F17',
  marqueeBgColor = '#fff',
  marqueeTextColor = '#120F17',
  borderColor = '#fff'
}) => {
  return (
    <div className="w-full h-full overflow-hidden" style={{ backgroundColor: bgColor }}>
      <nav className="flex flex-col h-full m-0 p-0">
        {items.map((item, idx) => (
          <MenuItem
            key={idx}
            {...item}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
            isFirst={idx === 0}
          />
        ))}
      </nav>
    </div>
  );
};

const MenuItem: React.FC<MenuItemProps> = ({
  link,
  text,
  image,
  speed,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  borderColor,
  isFirst
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [repetitions, setRepetitions] = useState(4);

  const animationDefaults = { duration: 0.6, ease: 'expo' };

  const findClosestEdge = (mouseX: number, mouseY: number, width: number, height: number): 'top' | 'bottom' => {
    const topEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY, 2);
    const bottomEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY - height, 2);
    return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
  };

  useEffect(() => {
    const calculateRepetitions = () => {
      if (!marqueeInnerRef.current) return;
      const marqueeContent = marqueeInnerRef.current.querySelector('.marquee-part') as HTMLElement;
      if (!marqueeContent) return;
      const contentWidth = marqueeContent.offsetWidth;
      const viewportWidth = window.innerWidth;
      const needed = Math.ceil(viewportWidth / contentWidth) + 2;
      setRepetitions(Math.max(4, needed));
    };

    calculateRepetitions();
    window.addEventListener('resize', calculateRepetitions);
    return () => window.removeEventListener('resize', calculateRepetitions);
  }, [text, image]);

  useEffect(() => {
    const setupMarquee = () => {
      if (!marqueeInnerRef.current) return;
      const marqueeContent = marqueeInnerRef.current.querySelector('.marquee-part') as HTMLElement;
      if (!marqueeContent) return;
      const contentWidth = marqueeContent.offsetWidth;
      if (contentWidth === 0) return;

      if (animationRef.current) {
        animationRef.current.kill();
      }

      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: 'none',
        repeat: -1
      });
    };

    const timer = setTimeout(setupMarquee, 50);
    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, [text, image, repetitions, speed]);

  const handleMouseEnter = (ev: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0)
      .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' }, 0);
  };

  const handleMouseLeave = (ev: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0);
  };

  return (
    <div
      className="flex-1 relative overflow-hidden text-center"
      ref={itemRef}
      style={{ borderTop: isFirst ? 'none'  }}
    >
      <a
        className="flex items-center justify-center h-full relative cursor-pointer uppercase no-underline font-semibold text-[4vh]"
        href={link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ color: textColor }}
      >
        {text}
      </a>
      <div
        className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none translate-y-[101%]"
        ref={marqueeRef}
        style={{ backgroundColor: marqueeBgColor }}
      >
        <div className="h-full w-fit flex" ref={marqueeInnerRef}>
          {[...Array(repetitions)].map((_, idx) => (
            <div className="marquee-part flex items-center flex-shrink-0" key={idx} style={{ color: marqueeTextColor }}>
              <span className="whitespace-nowrap uppercase font-normal text-[4vh] leading-[1] px-[1vw]">{text}</span>
              <div
                className="w-[200px] h-[7vh] my-[2em] mx-[2vw] py-[1em] rounded-[50px] bg-cover bg-center"
                style={{ backgroundImage: 'image' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlowingMenu;

`,
},

  {
    slug: 'magnetic-button',
    name: 'MagneticButton',
    category: 'Buttons',
    tagline: 'Follows the cursor within its bounds',
    description:
      'Tracks pointer position relative to the button center and offsets the button toward it with a spring, then snaps back on mouse leave.',
    preview: MagneticButton,
    sourcePath: 'MagneticButton.tsx',
    previewBackground: 'grid',
    new: true,
    installCommand: 'npm install framer-motion',
    dependencies: ['framer-motion'],
    props: [
      { name: 'strength', type: 'number', default: '0.35', description: 'How far the button travels toward the cursor.' },
      { name: 'children', type: 'ReactNode', default: '—', description: 'Button label or content.' },
    ],
    usage: `import MagneticButton from './MagneticButton'

<MagneticButton>Pull me closer</MagneticButton>`,
    code: `import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface MagneticButtonProps {
  children: React.ReactNode
  strength?: number
}

export default function MagneticButton({ children, strength = 0.35 }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * strength,
      y: (e.clientY - rect.top - rect.height / 2) * strength,
    })
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.3 }}
      className="rounded-full bg-white px-7 py-3 font-medium text-black"
    >
      {children}
    </motion.button>
  )
}`,
  },  
  {
    slug: 'spotlight-card',
    name: 'SpotlightCard',
    category: 'Cards',
    tagline: 'Cursor-tracked radial light',
    description:
      'Listens to mouse position inside the card and paints a soft radial gradient at that point, fading in and out on enter and leave.',
    preview: SpotlightCard,
    sourcePath: 'SpotlightCard.tsx',
    previewBackground: 'dot',
    new: true,
    installCommand: 'npm install framer-motion',
    dependencies: [],
    props: [
      { name: 'radius', type: 'number', default: '280', description: 'Diameter of the spotlight in pixels.' },
      { name: 'children', type: 'ReactNode', default: '—', description: 'Card content.' },
    ],
    usage: `import SpotlightCard from './SpotlightCard'

<SpotlightCard>
  <h4>Spotlight</h4>
  <p>A soft light that follows your cursor.</p>
</SpotlightCard>`,
    code: `import { useRef, useState } from 'react'

export default function SpotlightCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const [active, setActive] = useState(false)

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-neutral-900 p-6"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: \`radial-gradient(280px circle at \${pos.x}% \${pos.y}%, rgba(124,92,255,0.18), transparent 70%)\`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}`,
  },

{
  slug: 'fold-text',
  name: 'Fold Text',
  category: 'Text',
  tagline: '3D folding text animation',
  description:
    'A GSAP-powered text animation that unfolds characters, words, or lines around configurable hinges with 3D rotation, crease shading, staggered motion, hover, scroll, mount, and looping triggers.',
  preview: FoldText,
    sourcePath: 'FoldText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install gsap',
  dependencies: ['gsap'],
  props: [
    {
      name: 'text',
      type: 'string',
      default: "'Block seven'",
      description:
        'Sets the text displayed and animated by the component.',
    },
    {
      name: 'splitBy',
      type: "'char' | 'word' | 'line'",
      default: "'char'",
      description:
        'Determines whether the text is split into characters, words, or lines for the folding animation.',
    },
    {
      name: 'hinge',
      type: "'top' | 'bottom' | 'left' | 'right'",
      default: "'top'",
      description:
        'Sets the edge from which each text segment folds into view.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '0.65',
      description:
        'Controls the duration of each folding animation.',
    },
    {
      name: 'stagger',
      type: 'number',
      default: '0.045',
      description:
        'Controls the delay between each animated text segment.',
    },
    {
      name: 'ease',
      type: 'string',
      default: "'power3.out'",
      description:
        'Sets the GSAP easing function used for the folding animation.',
    },
    {
      name: 'perspective',
      type: 'number',
      default: '700',
      description:
        'Controls the 3D perspective depth applied to each text segment.',
    },
    {
      name: 'creaseShading',
      type: 'number',
      default: '0.55',
      description:
        'Controls the intensity of the simulated crease shading during the fold.',
    },
    {
      name: 'trigger',
      type: "'mount' | 'hover' | 'scroll' | 'loop'",
      default: "'mount'",
      description:
        'Determines when the folding animation starts.',
    },
    {
      name: 'fontSize',
      type: 'string | number',
      default: '80',
      description:
        'Sets the rendered text font size.',
    },
    {
      name: 'fontWeight',
      type: 'string | number',
      default: '800',
      description:
        'Sets the rendered text font weight.',
    },
    {
      name: 'color',
      type: 'string',
      default: "'#f7f2e8'",
      description:
        'Sets the text color.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'Adds custom CSS classes to the text wrapper.',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      default: '{}',
      description:
        'Applies custom inline styles to the text wrapper.',
    },
  ],
  usage: `
<FoldText
  text="Block Seven"
  splitBy="char"
  hinge="top"
  trigger="mount"
  duration={0.65}
  stagger={0.045}
  ease="power3.out"
  perspective={700}
  creaseShading={0.55}
  fontSize={80}
  fontWeight={800}
  color="#f7f2e8"
/>
`,
  code: `
import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type SplitBy = 'char' | 'word' | 'line';
type Hinge = 'top' | 'bottom' | 'left' | 'right';
type Trigger = 'mount' | 'hover' | 'scroll' | 'loop';

export interface FoldTextProps {
  text?: string;
  splitBy?: SplitBy;
  hinge?: Hinge;
  duration?: number;
  stagger?: number;
  ease?: string;
  perspective?: number;
  creaseShading?: number;
  trigger?: Trigger;
  fontSize?: string | number;
  fontWeight?: string | number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}

type HingeConfig = {
  origin: string;
  rotateX: number;
  rotateY: number;
};

const HINGE_CONFIG: Record<Hinge, HingeConfig> = {
  top: { origin: '50% 0%', rotateX: -92, rotateY: 0 },
  bottom: { origin: '50% 100%', rotateX: 92, rotateY: 0 },
  left: { origin: '0% 50%', rotateX: 0, rotateY: 92 },
  right: { origin: '100% 50%', rotateX: 0, rotateY: -92 }
};

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.min(max, Math.max(min, value));

const renderWhitespace = (
  value: string,
  key: string
): ReactNode[] =>
  value.split(/(\\n)/).map((part, index) => {
    if (part === '\\n') {
      return <br key={\`\${key}-br-\${index}\`} />;
    }

    if (!part) {
      return null;
    }

    return (
      <span
        className="fold-text-whitespace"
        key={\`\${key}-space-\${index}\`}
      >
        {part.replace(/ /g, '\\u00A0')}
      </span>
    );
  });

const FOLD_TEXT_STYLES = \`.fold-text {
  display: inline-block;
  color: var(--fold-text-color, currentColor);
  font-size: var(--fold-text-font-size, inherit);
  font-weight: var(--fold-text-font-weight, inherit);
  line-height: 0.95;
  letter-spacing: -0.04em;
  white-space: pre-wrap;
  user-select: text;
}

.fold-text-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.fold-text-visual {
  display: inline;
}

.fold-text-line {
  display: block;
}

.fold-text-whitespace {
  display: inline;
}

.fold-text-segment {
  display: inline-block;
  line-height: inherit;
  perspective: var(--fold-perspective, 700px);
  transform-style: preserve-3d;
  vertical-align: baseline;
}

.fold-text-segment[data-fold-split='line'] {
  display: block;
}

.fold-text-piece {
  position: relative;
  display: inline-block;
  color: inherit;
  line-height: inherit;
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform, opacity;
}

.fold-text-piece::after {
  content: '';
  position: absolute;
  inset: -0.08em -0.02em;
  pointer-events: none;
  opacity: var(--fold-crease, 0);
  mix-blend-mode: multiply;
  border-radius: 0.08em;
}

.fold-text-piece[data-fold-hinge='top']::after {
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.58) 0%,
    rgba(0, 0, 0, 0.22) 42%,
    rgba(255, 255, 255, 0.26) 100%
  );
}

.fold-text-piece[data-fold-hinge='bottom']::after {
  background: linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.58) 0%,
    rgba(0, 0, 0, 0.22) 42%,
    rgba(255, 255, 255, 0.26) 100%
  );
}

.fold-text-piece[data-fold-hinge='left']::after {
  background: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.58) 0%,
    rgba(0, 0, 0, 0.22) 42%,
    rgba(255, 255, 255, 0.26) 100%
  );
}

.fold-text-piece[data-fold-hinge='right']::after {
  background: linear-gradient(
    270deg,
    rgba(0, 0, 0, 0.58) 0%,
    rgba(0, 0, 0, 0.22) 42%,
    rgba(255, 255, 255, 0.26) 100%
  );
}

@media (prefers-reduced-motion: reduce) {
  .fold-text-piece {
    transform: none !important;
  }

  .fold-text-piece::after {
    opacity: 0 !important;
  }
}\`;

const FoldText = ({
  text = 'Design unfolds',
  splitBy = 'char',
  hinge = 'top',
  duration = 0.65,
  stagger = 0.045,
  ease = 'power3.out',
  perspective = 700,
  creaseShading = 0.55,
  trigger = 'mount',
  fontSize = 80,
  fontWeight = 800,
  color = '#f7f2e8',
  className = '',
  style = {}
}: FoldTextProps) => {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const hingeConfig =
    HINGE_CONFIG[hinge] || HINGE_CONFIG.top;

  const safeCrease = clamp(creaseShading, 0, 1);
  const safePerspective = Math.max(120, perspective);

  const segments = useMemo(() => {
    let segmentIndex = 0;

    const renderSegment = (
      content: string,
      key: string,
      split: SplitBy = splitBy
    ): ReactNode => {
      segmentIndex += 1;

      return (
        <span
          className="fold-text-segment"
          data-fold-split={split}
          key={key}
          style={
            {
              '--fold-perspective': \`\${safePerspective}px\`
            } as CSSProperties
          }
        >
          <span
            className="fold-text-piece"
            data-fold-hinge={hinge}
            style={
              {
                transformOrigin: hingeConfig.origin,
                '--fold-crease': 0
              } as CSSProperties
            }
          >
            {content || '\\u00A0'}
          </span>
        </span>
      );
    };

    if (splitBy === 'line') {
      return text.split('\\n').map((line, index) => (
        <span
          className="fold-text-line"
          key={\`line-\${index}\`}
        >
          {renderSegment(
            line || '\\u00A0',
            \`segment-line-\${index}\`,
            'line'
          )}
        </span>
      ));
    }

    if (splitBy === 'word') {
      return text.split(/(\\s+)/).flatMap((part, index) => {
        if (!part) return [];

        if (/^\\s+$/.test(part)) {
          return renderWhitespace(part, \`ws-\${index}\`);
        }

        return renderSegment(
          part,
          \`segment-word-\${segmentIndex}\`
        );
      });
    }

    return Array.from(text).map((char, index) => {
      if (char === '\\n') {
        return <br key={\`br-\${index}\`} />;
      }

      return renderSegment(
        char === ' ' ? '\\u00A0' : char,
        \`segment-char-\${index}\`
      );
    });
  }, [
    text,
    splitBy,
    hinge,
    hingeConfig.origin,
    safePerspective
  ]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const pieces = Array.from(
      root.querySelectorAll<HTMLElement>(
        '.fold-text-piece'
      )
    );

    if (!pieces.length) {
      return undefined;
    }

    const reduceMotion =
      window.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    const activeDuration = reduceMotion
      ? Math.min(duration, 0.22)
      : duration;

    const activeStagger = reduceMotion
      ? Math.min(stagger, 0.02)
      : stagger;

    const fromVars = {
      opacity: 0,
      rotateX: reduceMotion
        ? 0
        : hingeConfig.rotateX,
      rotateY: reduceMotion
        ? 0
        : hingeConfig.rotateY,
      '--fold-crease': reduceMotion
        ? 0
        : safeCrease,
      transformOrigin: hingeConfig.origin,
      force3D: true
    };

    const toVars = {
      opacity: 1,
      rotateX: 0,
      rotateY: 0,
      '--fold-crease': 0,
      duration: activeDuration,
      ease: reduceMotion
        ? 'power1.out'
        : ease,
      stagger: activeStagger,
      clearProps: 'willChange'
    };

    const killTimeline = () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      gsap.killTweensOf(pieces);
    };

    const play = (
      repeat: boolean
    ): gsap.core.Timeline => {
      killTimeline();

      timelineRef.current = gsap.timeline({
        repeat: repeat ? -1 : 0,
        repeatDelay: repeat ? 0.75 : 0
      });

      timelineRef.current.fromTo(
        pieces,
        fromVars,
        toVars
      );

      return timelineRef.current;
    };

    let scrollTrigger:
      | ReturnType<typeof ScrollTrigger.create>
      | undefined;

    let hoverHandler:
      | (() => void)
      | undefined;

    if (trigger === 'hover') {
      gsap.set(pieces, {
        opacity: 1,
        rotateX: 0,
        rotateY: 0,
        '--fold-crease': 0,
        transformOrigin: hingeConfig.origin
      });

      hoverHandler = () => play(false);

      root.addEventListener(
        'mouseenter',
        hoverHandler
      );
    } else if (trigger === 'scroll') {
      gsap.set(pieces, fromVars);

      scrollTrigger = ScrollTrigger.create({
        trigger: root,
        start: 'top 82%',
        once: true,
        onEnter: () => play(false)
      });
    } else if (trigger === 'loop') {
      play(true);
    } else {
      play(false);
    }

    return () => {
      if (hoverHandler) {
        root.removeEventListener(
          'mouseenter',
          hoverHandler
        );
      }

      scrollTrigger?.kill();
      killTimeline();
    };
  }, [
    text,
    splitBy,
    hinge,
    duration,
    stagger,
    ease,
    perspective,
    safeCrease,
    trigger,
    hingeConfig.origin,
    hingeConfig.rotateX,
    hingeConfig.rotateY
  ]);

  const rootStyle: CSSProperties = {
    '--fold-text-font-size':
      typeof fontSize === 'number'
        ? \`\${fontSize}px\`
        : fontSize,
    '--fold-text-font-weight': fontWeight,
    '--fold-text-color': color,
    ...style
  } as CSSProperties;

  return (
    <>
      <style>{FOLD_TEXT_STYLES}</style>

      <span
        ref={rootRef}
        className={\`fold-text \${className}\`.trim()}
        style={rootStyle}
      >
        <span className="fold-text-sr-only">
          {text}
        </span>

        <span
          className="fold-text-visual"
          aria-hidden="true"
        >
          {segments}
        </span>
      </span>
    </>
  );
};

export default FoldText;
`,
},

{
  slug: 'folder',
  name: 'Folder',
  category: 'Objects',
  tagline: 'Interactive 3D folder',
  description:
    'An interactive folder component with layered paper items, open and close states, cursor-responsive paper movement, keyboard accessibility, customizable colors, and scalable sizing.',
  preview: Folder,
    sourcePath: 'Folder.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: '',
  dependencies: [],
  props: [
    {
      name: 'color',
      type: 'string',
      default: "'#27c5ff'",
      description:
        'Sets the primary color of the folder front and tab.',
    },
    {
      name: 'size',
      type: 'number',
      default: '1',
      description:
        'Controls the overall scale of the folder.',
    },
    {
      name: 'items',
      type: 'React.ReactNode[]',
      default: '[]',
      description:
        'Defines the content displayed as the layered papers inside the folder. Only the first three items are rendered.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'Adds custom CSS classes to the folder wrapper.',
    },
  ],
  usage: `
<div
  style={{
    height: '600px',
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
  }}
>
  <Folder
    size={1.9}
    color="#3b86f6"
    items={[
      <span style={{ padding: 12, color: '#111' }}>Project</span>,
      <span style={{ padding: 12, color: '#111' }}>Design</span>,
      <span style={{ padding: 12, color: '#111' }}>Notes</span>,
    ]}
  />
</div>
`,
  code: `
import React, { useState } from 'react';

interface FolderProps {
  color?: string;
  size?: number;
  items?: React.ReactNode[];
  className?: string;
}

const darkenColor = (
  hex: string,
  percent: number
): string => {
  let color = hex.startsWith('#')
    ? hex.slice(1)
    : hex;

  if (color.length === 3) {
    color = color
      .split('')
      .map(c => c + c)
      .join('');
  }

  const num = parseInt(
    color.slice(0, 6),
    16
  );

  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;

  r = Math.max(
    0,
    Math.min(
      255,
      Math.floor(r * (1 - percent))
    )
  );

  g = Math.max(
    0,
    Math.min(
      255,
      Math.floor(g * (1 - percent))
    )
  );

  b = Math.max(
    0,
    Math.min(
      255,
      Math.floor(b * (1 - percent))
    )
  );

  return (
    '#' +
    ((1 << 24) +
      (r << 16) +
      (g << 8) +
      b)
      .toString(16)
      .slice(1)
      .toUpperCase()
  );
};

const Folder: React.FC<FolderProps> = ({
  color = '#27b7ff',
  size = 1,
  items = [],
  className = ''
}) => {
  const maxItems = 3;

  const papers = items.slice(
    0,
    maxItems
  );

  while (papers.length < maxItems) {
    papers.push(null);
  }

  const [open, setOpen] =
    useState(false);

  const [paperOffsets, setPaperOffsets] =
    useState<{ x: number; y: number }[]>(
      Array.from(
        { length: maxItems },
        () => ({
          x: 0,
          y: 0
        })
      )
    );

  const folderBackColor =
    darkenColor(color, 0.08);

  const paper1 =
    darkenColor('#ffffff', 0.1);

  const paper2 =
    darkenColor('#ffffff', 0.05);

  const paper3 = '#ffffff';

  const handleClick = () => {
    setOpen(prev => !prev);

    if (open) {
      setPaperOffsets(
        Array.from(
          { length: maxItems },
          () => ({
            x: 0,
            y: 0
          })
        )
      );
    }
  };

  const handlePaperMouseMove = (
    e: React.MouseEvent<
      HTMLDivElement,
      MouseEvent
    >,
    index: number
  ) => {
    if (!open) return;

    const rect =
      e.currentTarget.getBoundingClientRect();

    const centerX =
      rect.left + rect.width / 2;

    const centerY =
      rect.top + rect.height / 2;

    const offsetX =
      (e.clientX - centerX) * 0.15;

    const offsetY =
      (e.clientY - centerY) * 0.15;

    setPaperOffsets(prev => {
      const newOffsets = [...prev];

      newOffsets[index] = {
        x: offsetX,
        y: offsetY
      };

      return newOffsets;
    });
  };

  const handlePaperMouseLeave = (
    _e: React.MouseEvent<
      HTMLDivElement,
      MouseEvent
    >,
    index: number
  ) => {
    setPaperOffsets(prev => {
      const newOffsets = [...prev];

      newOffsets[index] = {
        x: 0,
        y: 0
      };

      return newOffsets;
    });
  };

  const folderStyle: React.CSSProperties = {
    '--folder-color': color,
    '--folder-back-color':
      folderBackColor,
    '--paper-1': paper1,
    '--paper-2': paper2,
    '--paper-3': paper3
  } as React.CSSProperties;

  const scaleStyle = {
    transform: \`scale(\${size})\`
  };

  const getOpenTransform = (
    index: number
  ) => {
    if (index === 0) {
      return 'translate(-120%, -70%) rotate(-15deg)';
    }

    if (index === 1) {
      return 'translate(10%, -70%) rotate(15deg)';
    }

    if (index === 2) {
      return 'translate(-50%, -100%) rotate(5deg)';
    }

    return '';
  };

  return (
    <div
      style={scaleStyle}
      className={className}
    >
      <div
        className={\`group relative transition-all duration-200 ease-in cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 \${
          !open
            ? 'hover:-translate-y-2'
            : ''
        }\`}
        style={{
          ...folderStyle,
          transform: open
            ? 'translateY(-8px)'
            : undefined
        }}
        onClick={handleClick}
        onKeyDown={e => {
          if (
            e.key === 'Enter' ||
            e.key === ' '
          ) {
            e.preventDefault();
            handleClick();
          }
        }}
        tabIndex={0}
        role="button"
        aria-expanded={open}
        aria-label={
          open
            ? 'Close folder'
            : 'Open folder'
        }
      >
        <div
          className="relative w-[100px] h-[80px] rounded-tl-0 rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]"
          style={{
            backgroundColor:
              folderBackColor
          }}
        >
          <span
            className="absolute z-0 bottom-[98%] left-0 w-[30px] h-[10px] rounded-tl-[5px] rounded-tr-[5px] rounded-bl-0 rounded-br-0"
            style={{
              backgroundColor:
                folderBackColor
            }}
          />

          {papers.map((item, i) => {
            let sizeClasses = '';

            if (i === 0) {
              sizeClasses =
                'w-[70%] h-[80%]';
            }

            if (i === 1) {
              sizeClasses = open
                ? 'w-[80%] h-[80%]'
                : 'w-[80%] h-[70%]';
            }

            if (i === 2) {
              sizeClasses = open
                ? 'w-[90%] h-[80%]'
                : 'w-[90%] h-[60%]';
            }

            const transformStyle =
              open
                ? \`\${getOpenTransform(i)} translate(\${paperOffsets[i].x}px, \${paperOffsets[i].y}px)\`
                : undefined;

            return (
              <div
                key={i}
                onMouseMove={e =>
                  handlePaperMouseMove(
                    e,
                    i
                  )
                }
                onMouseLeave={e =>
                  handlePaperMouseLeave(
                    e,
                    i
                  )
                }
                className={\`absolute z-20 bottom-[10%] left-1/2 transition-all duration-300 ease-in-out \${
                  !open
                    ? 'transform -translate-x-1/2 translate-y-[10%] group-hover:translate-y-0'
                    : 'hover:scale-110'
                } \${sizeClasses}\`}
                style={{
                  ...(!open
                    ? {}
                    : {
                        transform:
                          transformStyle
                      }),
                  backgroundColor:
                    i === 0
                      ? paper1
                      : i === 1
                        ? paper2
                        : paper3,
                  borderRadius: '10px'
                }}
              >
                {item}
              </div>
            );
          })}

          <div
            className={\`absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out \${
              !open
                ? 'group-hover:[transform:skew(15deg)_scaleY(0.6)]'
                : ''
            }\`}
            style={{
              backgroundColor: color,
              borderRadius:
                '5px 10px 10px 10px',
              ...(open && {
                transform:
                  'skew(15deg) scaleY(0.6)'
              })
            }}
          />

          <div
            className={\`absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out \${
              !open
                ? 'group-hover:[transform:skew(-15deg)_scaleY(0.6)]'
                : ''
            }\`}
            style={{
              backgroundColor: color,
              borderRadius:
                '5px 10px 10px 10px',
              ...(open && {
                transform:
                  'skew(-15deg) scaleY(0.6)'
              })
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Folder;
`,
},

{
  slug: 'galaxy',
  name: 'Galaxy',
  category: 'Backgrounds',
  tagline: 'Interactive animated starfield',
  description:
    'A WebGL-powered galaxy background with layered procedural stars, mouse repulsion, twinkling, rotation, glow, hue shifting, adjustable density, transparency, and light-mode rendering.',
  preview: Galaxy,
    sourcePath: 'Galaxy.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,
  installCommand: 'npm install ogl',
  dependencies: ['ogl'],
  props: [
    {
      name: 'focal',
      type: '[number, number]',
      default: '[0.5, 0.5]',
      description:
        'Sets the focal point used to position the center of the galaxy.',
    },
    {
      name: 'rotation',
      type: '[number, number]',
      default: '[1.0, 0.0]',
      description:
        'Controls the base rotation matrix applied to the starfield.',
    },
    {
      name: 'starSpeed',
      type: 'number',
      default: '0.5',
      description:
        'Controls the movement speed of the procedural star layers.',
    },
    {
      name: 'density',
      type: 'number',
      default: '1',
      description:
        'Controls the overall density and scale of the stars.',
    },
    {
      name: 'hueShift',
      type: 'number',
      default: '140',
      description:
        'Shifts the hue of the generated star colors.',
    },
    {
      name: 'disableAnimation',
      type: 'boolean',
      default: 'false',
      description:
        'Disables time-based star animation while keeping the galaxy rendered.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '1.0',
      description:
        'Controls the overall speed multiplier used by the shader animation.',
    },
    {
      name: 'mouseInteraction',
      type: 'boolean',
      default: 'true',
      description:
        'Enables mouse movement interaction with the galaxy.',
    },
    {
      name: 'glowIntensity',
      type: 'number',
      default: '0.3',
      description:
        'Controls the brightness and glow intensity of individual stars.',
    },
    {
      name: 'saturation',
      type: 'number',
      default: '0.0',
      description:
        'Controls the color saturation of the generated stars.',
    },
    {
      name: 'mouseRepulsion',
      type: 'boolean',
      default: 'true',
      description:
        'Makes stars repel away from the mouse position.',
    },
    {
      name: 'twinkleIntensity',
      type: 'number',
      default: '0.3',
      description:
        'Controls the intensity of the procedural star twinkling.',
    },
    {
      name: 'rotationSpeed',
      type: 'number',
      default: '0.1',
      description:
        'Controls the automatic rotational movement of the galaxy.',
    },
    {
      name: 'repulsionStrength',
      type: 'number',
      default: '2',
      description:
        'Controls how strongly stars are pushed away from the mouse.',
    },
    {
      name: 'autoCenterRepulsion',
      type: 'number',
      default: '0',
      description:
        'Adds automatic repulsion around the center of the galaxy.',
    },
    {
      name: 'transparent',
      type: 'boolean',
      default: 'true',
      description:
        'Enables transparent WebGL rendering behind the starfield.',
    },
    {
      name: 'lightMode',
      type: 'boolean',
      default: 'false',
      description:
        'Switches the galaxy into a light background rendering mode.',
    },
  ],
  usage: `
<div
  style={{
    width: '100%',
    height: '600px',
    position: 'relative',
  }}
>
  <Galaxy
    mouseRepulsion
    mouseInteraction
    density={1}
    glowIntensity={0.3}
    saturation={0}
    hueShift={140}
    twinkleIntensity={0.3}
    rotationSpeed={0.1}
    repulsionStrength={2}
    autoCenterRepulsion={0}
    starSpeed={0.5}
    speed={1}
  />
</div>
`,
  code: `
import { Renderer, Program, Mesh, Color, Triangle } from 'ogl';
import { useEffect, useRef } from 'react';

const vertexShader = \`
attribute vec2 uv;
attribute vec2 position;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0, 1);
}
\`;

const fragmentShader = \`
precision highp float;

uniform float uTime;
uniform vec3 uResolution;
uniform vec2 uFocal;
uniform vec2 uRotation;
uniform float uStarSpeed;
uniform float uDensity;
uniform float uHueShift;
uniform float uSpeed;
uniform vec2 uMouse;
uniform float uGlowIntensity;
uniform float uSaturation;
uniform bool uMouseRepulsion;
uniform float uTwinkleIntensity;
uniform float uRotationSpeed;
uniform float uRepulsionStrength;
uniform float uMouseActiveFactor;
uniform float uAutoCenterRepulsion;
uniform bool uTransparent;
uniform float uLightMode;

varying vec2 vUv;

#define NUM_LAYER 4.0
#define STAR_COLOR_CUTOFF 0.2
#define MAT45 mat2(
  0.7071,
  -0.7071,
  0.7071,
  0.7071
)
#define PERIOD 3.0

float Hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float tri(float x) {
  return abs(fract(x) * 2.0 - 1.0);
}

float tris(float x) {
  float t = fract(x);
  return 1.0 -
    smoothstep(
      0.0,
      1.0,
      abs(2.0 * t - 1.0)
    );
}

float trisn(float x) {
  float t = fract(x);
  return 2.0 *
    (
      1.0 -
      smoothstep(
        0.0,
        1.0,
        abs(2.0 * t - 1.0)
      )
    ) -
    1.0;
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(
    1.0,
    2.0 / 3.0,
    1.0 / 3.0,
    3.0
  );

  vec3 p = abs(
    fract(c.xxx + K.xyz) *
    6.0 -
    K.www
  );

  return c.z *
    mix(
      K.xxx,
      clamp(p - K.xxx, 0.0, 1.0),
      c.y
    );
}

float Star(vec2 uv, float flare) {
  float d = length(uv);

  float m =
    (0.05 * uGlowIntensity) /
    d;

  float rays =
    smoothstep(
      0.0,
      1.0,
      1.0 -
      abs(
        uv.x *
        uv.y *
        1000.0
      )
    );

  m +=
    rays *
    flare *
    uGlowIntensity;

  uv *= MAT45;

  rays =
    smoothstep(
      0.0,
      1.0,
      1.0 -
      abs(
        uv.x *
        uv.y *
        1000.0
      )
    );

  m +=
    rays *
    0.3 *
    flare *
    uGlowIntensity;

  m *=
    smoothstep(
      1.0,
      0.2,
      d
    );

  return m;
}

vec3 StarLayer(vec2 uv) {
  vec3 col = vec3(0.0);

  vec2 gv =
    fract(uv) -
    0.5;

  vec2 id =
    floor(uv);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset =
        vec2(
          float(x),
          float(y)
        );

      vec2 si =
        id +
        vec2(
          float(x),
          float(y)
        );

      float seed =
        Hash21(si);

      float size =
        fract(
          seed *
          345.32
        );

      float glossLocal =
        tri(
          uStarSpeed /
          (
            PERIOD *
            seed +
            1.0
          )
        );

      float flareSize =
        smoothstep(
          0.9,
          1.0,
          size
        ) *
        glossLocal;

      float red =
        smoothstep(
          STAR_COLOR_CUTOFF,
          1.0,
          Hash21(si + 1.0)
        ) +
        STAR_COLOR_CUTOFF;

      float blu =
        smoothstep(
          STAR_COLOR_CUTOFF,
          1.0,
          Hash21(si + 3.0)
        ) +
        STAR_COLOR_CUTOFF;

      float grn =
        min(red, blu) *
        seed;

      vec3 base =
        vec3(
          red,
          grn,
          blu
        );

      float hue =
        atan(
          base.g - base.r,
          base.b - base.r
        ) /
        (2.0 * 3.14159) +
        0.5;

      hue =
        fract(
          hue +
          uHueShift /
          360.0
        );

      float sat =
        length(
          base -
          vec3(
            dot(
              base,
              vec3(
                0.299,
                0.587,
                0.114
              )
            )
          )
        ) *
        uSaturation;

      float val =
        max(
          max(
            base.r,
            base.g
          ),
          base.b
        );

      base =
        hsv2rgb(
          vec3(
            hue,
            sat,
            val
          )
        );

      vec2 pad =
        vec2(
          tris(
            seed *
            34.0 +
            uTime *
            uSpeed /
            10.0
          ),
          tris(
            seed *
            38.0 +
            uTime *
            uSpeed /
            30.0
          )
        ) -
        0.5;

      float star =
        Star(
          gv -
          offset -
          pad,
          flareSize
        );

      vec3 color =
        base;

      float twinkle =
        trisn(
          uTime *
          uSpeed +
          seed *
          6.2831
        ) *
        0.5 +
        1.0;

      twinkle =
        mix(
          1.0,
          twinkle,
          uTwinkleIntensity
        );

      star *= twinkle;

      col +=
        star *
        size *
        color;
    }
  }

  return col;
}

void main() {
  vec2 focalPx =
    uFocal *
    uResolution.xy;

  vec2 uv =
    (
      vUv *
      uResolution.xy -
      focalPx
    ) /
    uResolution.y;

  vec2 mouseNorm =
    uMouse -
    vec2(0.5);

  if (uAutoCenterRepulsion > 0.0) {
    vec2 centerUV =
      vec2(0.0, 0.0);

    float centerDist =
      length(
        uv -
        centerUV
      );

    vec2 repulsion =
      normalize(
        uv -
        centerUV
      ) *
      (
        uAutoCenterRepulsion /
        (centerDist + 0.1)
      );

    uv +=
      repulsion *
      0.05;
  } else if (uMouseRepulsion) {
    vec2 mousePosUV =
      (
        uMouse *
        uResolution.xy -
        focalPx
      ) /
      uResolution.y;

    float mouseDist =
      length(
        uv -
        mousePosUV
      );

    vec2 repulsion =
      normalize(
        uv -
        mousePosUV
      ) *
      (
        uRepulsionStrength /
        (mouseDist + 0.1)
      );

    uv +=
      repulsion *
      0.05 *
      uMouseActiveFactor;
  } else {
    vec2 mouseOffset =
      mouseNorm *
      0.1 *
      uMouseActiveFactor;

    uv +=
      mouseOffset;
  }

  float autoRotAngle =
    uTime *
    uRotationSpeed;

  mat2 autoRot =
    mat2(
      cos(autoRotAngle),
      -sin(autoRotAngle),
      sin(autoRotAngle),
      cos(autoRotAngle)
    );

  uv =
    autoRot *
    uv;

  uv =
    mat2(
      uRotation.x,
      -uRotation.y,
      uRotation.y,
      uRotation.x
    ) *
    uv;

  vec3 col =
    vec3(0.0);

  for (
    float i = 0.0;
    i < 1.0;
    i += 1.0 / NUM_LAYER
  ) {
    float depth =
      fract(
        i +
        uStarSpeed *
        uSpeed
      );

    float scale =
      mix(
        20.0 *
        uDensity,
        0.5 *
        uDensity,
        depth
      );

    float fade =
      depth *
      smoothstep(
        1.0,
        0.9,
        depth
      );

    col +=
      StarLayer(
        uv *
        scale +
        i *
        453.32
      ) *
      fade;
  }

  if (uLightMode > 0.5) {
    float energy =
      max(
        max(
          col.r,
          col.g
        ),
        col.b
      );

    float coverage =
      clamp(
        smoothstep(
          0.0,
          0.42,
          energy
        ) *
        0.92,
        0.0,
        0.92
      );

    vec3 ink =
      clamp(
        col *
        0.48,
        0.0,
        0.82
      );

    gl_FragColor =
      vec4(
        mix(
          vec3(1.0),
          ink,
          coverage
        ),
        1.0
      );
  } else if (uTransparent) {
    float alpha =
      length(col);

    alpha =
      smoothstep(
        0.0,
        0.3,
        alpha
      );

    alpha =
      min(
        alpha,
        1.0
      );

    gl_FragColor =
      vec4(
        col,
        alpha
      );
  } else {
    gl_FragColor =
      vec4(
        col,
        1.0
      );
  }
}
\`;

interface GalaxyProps {
  focal?: [number, number];
  rotation?: [number, number];
  starSpeed?: number;
  density?: number;
  hueShift?: number;
  disableAnimation?: boolean;
  speed?: number;
  mouseInteraction?: boolean;
  glowIntensity?: number;
  saturation?: number;
  mouseRepulsion?: boolean;
  twinkleIntensity?: number;
  rotationSpeed?: number;
  repulsionStrength?: number;
  autoCenterRepulsion?: number;
  transparent?: boolean;
  lightMode?: boolean;
}

export default function Galaxy({
  focal = [0.5, 0.5],
  rotation = [1.0, 0.0],
  starSpeed = 0.5,
  density = 1,
  hueShift = 140,
  disableAnimation = false,
  speed = 1.0,
  mouseInteraction = true,
  glowIntensity = 0.3,
  saturation = 0.0,
  mouseRepulsion = true,
  repulsionStrength = 2,
  twinkleIntensity = 0.3,
  rotationSpeed = 0.1,
  autoCenterRepulsion = 0,
  transparent = true,
  lightMode = false,
  ...rest
}: GalaxyProps) {
  const ctnDom =
    useRef<HTMLDivElement>(null);

  const targetMousePos =
    useRef({
      x: 0.5,
      y: 0.5
    });

  const smoothMousePos =
    useRef({
      x: 0.5,
      y: 0.5
    });

  const targetMouseActive =
    useRef(0.0);

  const smoothMouseActive =
    useRef(0.0);

  useEffect(() => {
    if (!ctnDom.current) return;

    const ctn =
      ctnDom.current;

    const renderer =
      new Renderer({
        alpha: transparent,
        premultipliedAlpha: false
      });

    const gl =
      renderer.gl;

    if (lightMode) {
      gl.clearColor(
        1,
        1,
        1,
        1
      );
    } else if (transparent) {
      gl.enable(gl.BLEND);

      gl.blendFunc(
        gl.SRC_ALPHA,
        gl.ONE_MINUS_SRC_ALPHA
      );

      gl.clearColor(
        0,
        0,
        0,
        0
      );
    } else {
      gl.clearColor(
        0,
        0,
        0,
        1
      );
    }

    let program: Program;

    function resize() {
      const scale = 1;

      renderer.setSize(
        ctn.offsetWidth *
          scale,
        ctn.offsetHeight *
          scale
      );

      if (program) {
        program.uniforms
          .uResolution
          .value =
          new Color(
            gl.canvas.width,
            gl.canvas.height,
            gl.canvas.width /
              gl.canvas.height
          );
      }
    }

    window.addEventListener(
      'resize',
      resize,
      false
    );

    resize();

    const geometry =
      new Triangle(gl);

    program =
      new Program(gl, {
        vertex:
          vertexShader,
        fragment:
          fragmentShader,
        uniforms: {
          uTime: {
            value: 0
          },

          uResolution: {
            value:
              new Color(
                gl.canvas.width,
                gl.canvas.height,
                gl.canvas.width /
                  gl.canvas.height
              )
          },

          uFocal: {
            value:
              new Float32Array(
                focal
              )
          },

          uRotation: {
            value:
              new Float32Array(
                rotation
              )
          },

          uStarSpeed: {
            value:
              starSpeed
          },

          uDensity: {
            value:
              density
          },

          uHueShift: {
            value:
              hueShift
          },

          uSpeed: {
            value:
              speed
          },

          uMouse: {
            value:
              new Float32Array([
                smoothMousePos
                  .current
                  .x,
                smoothMousePos
                  .current
                  .y
              ])
          },

          uGlowIntensity: {
            value:
              glowIntensity
          },

          uSaturation: {
            value:
              saturation
          },

          uMouseRepulsion: {
            value:
              mouseRepulsion
          },

          uTwinkleIntensity: {
            value:
              twinkleIntensity
          },

          uRotationSpeed: {
            value:
              rotationSpeed
          },

          uRepulsionStrength: {
            value:
              repulsionStrength
          },

          uMouseActiveFactor: {
            value: 0.0
          },

          uAutoCenterRepulsion: {
            value:
              autoCenterRepulsion
          },

          uTransparent: {
            value:
              transparent
          },

          uLightMode: {
            value:
              lightMode
                ? 1
                : 0
          }
        }
      });

    const mesh =
      new Mesh(gl, {
        geometry,
        program
      });

    let animateId: number;

    function update(t: number) {
      animateId =
        requestAnimationFrame(
          update
        );

      if (!disableAnimation) {
        program.uniforms
          .uTime
          .value =
          t * 0.001;

        program.uniforms
          .uStarSpeed
          .value =
          (t * 0.001 *
            starSpeed) /
          10.0;
      }

      const lerpFactor =
        0.05;

      smoothMousePos
        .current
        .x +=
        (
          targetMousePos
            .current.x -
          smoothMousePos
            .current.x
        ) *
        lerpFactor;

      smoothMousePos
        .current
        .y +=
        (
          targetMousePos
            .current.y -
          smoothMousePos
            .current.y
        ) *
        lerpFactor;

      smoothMouseActive
        .current +=
        (
          targetMouseActive
            .current -
          smoothMouseActive
            .current
        ) *
        lerpFactor;

      program.uniforms
        .uMouse
        .value[0] =
        smoothMousePos
          .current
          .x;

      program.uniforms
        .uMouse
        .value[1] =
        smoothMousePos
          .current
          .y;

      program.uniforms
        .uMouseActiveFactor
        .value =
        smoothMouseActive
          .current;

      renderer.render({
        scene: mesh
      });
    }

    animateId =
      requestAnimationFrame(
        update
      );

    ctn.appendChild(
      gl.canvas
    );

    function handleMouseMove(
      e: MouseEvent
    ) {
      const rect =
        ctn.getBoundingClientRect();

      const x =
        (e.clientX -
          rect.left) /
        rect.width;

      const y =
        1.0 -
        (e.clientY -
          rect.top) /
          rect.height;

      targetMousePos.current = {
        x,
        y
      };

      targetMouseActive
        .current = 1.0;
    }

    function handleMouseLeave() {
      targetMouseActive
        .current = 0.0;
    }

    if (mouseInteraction) {
      ctn.addEventListener(
        'mousemove',
        handleMouseMove
      );

      ctn.addEventListener(
        'mouseleave',
        handleMouseLeave
      );
    }

    return () => {
      cancelAnimationFrame(
        animateId
      );

      window.removeEventListener(
        'resize',
        resize
      );

      if (mouseInteraction) {
        ctn.removeEventListener(
          'mousemove',
          handleMouseMove
        );

        ctn.removeEventListener(
          'mouseleave',
          handleMouseLeave
        );
      }

      if (
        ctn.contains(
          gl.canvas
        )
      ) {
        ctn.removeChild(
          gl.canvas
        );
      }

      gl.getExtension(
        'WEBGL_lose_context'
      )?.loseContext();
    };
  }, [
    focal,
    rotation,
    starSpeed,
    density,
    hueShift,
    disableAnimation,
    speed,
    mouseInteraction,
    glowIntensity,
    saturation,
    mouseRepulsion,
    twinkleIntensity,
    rotationSpeed,
    repulsionStrength,
    autoCenterRepulsion,
    transparent,
    lightMode
  ]);

  return (
    <div
      ref={ctnDom}
      className="galaxy-container"
      {...rest}
    />
  );
}
`,
},

{
  slug: 'bubble-menu',
  name: 'BubbleMenu',
  category: 'Menu',
  tagline: 'Playful animated navigation',
  description:
    'An animated bubble navigation menu with GSAP-powered staggered entrance and exit animations, responsive layouts, and customizable hover states.',
  preview: BubbleMenu,
    sourcePath: 'BubbleMenu.tsx',
  previewBackground: 'plain',
  previewFill: true,
  new: true,
  installCommand: 'npm install gsap',
  dependencies: ['gsap'],
  props: [
    {
      name: 'logo',
      type: 'ReactNode | string',
      default: '—',
      description: 'Logo content or image URL displayed inside the menu.',
    },
    {
      name: 'items',
      type: 'MenuItem[]',
      default: 'default items',
      description: 'Navigation links displayed as animated bubbles.',
    },
    {
      name: 'menuBg',
      type: 'string',
      default: '#fff',
      description: 'Background color for the logo and menu button.',
    },
    {
      name: 'menuContentColor',
      type: 'string',
      default: '#111',
      description: 'Color of the menu icon and navigation text.',
    },
    {
      name: 'useFixedPosition',
      type: 'boolean',
      default: 'false',
      description: 'Whether the menu and overlay use fixed positioning.',
    },
    {
      name: 'animationEase',
      type: 'string',
      default: 'back.out(1.5)',
      description: 'GSAP easing used for bubble animations.',
    },
    {
      name: 'animationDuration',
      type: 'number',
      default: '0.5',
      description: 'Duration of each bubble animation.',
    },
    {
      name: 'staggerDelay',
      type: 'number',
      default: '0.12',
      description: 'Delay between each bubble animation.',
    },
  ],
  usage: `import BubbleMenu from './BubbleMenu'

const items = [
  {
    label: 'home',
    href: '#',
    ariaLabel: 'Home',
    rotation: -8,
    hoverStyles: {
      bgColor: '#3b82f6',
      textColor: '#ffffff'
    }
  },
  {
    label: 'about',
    href: '#',
    ariaLabel: 'About',
    rotation: 8,
    hoverStyles: {
      bgColor: '#10b981',
      textColor: '#ffffff'
    }
  },
  {
    label: 'projects',
    href: '#',
    ariaLabel: 'Projects',
    rotation: 8,
    hoverStyles: {
      bgColor: '#f59e0b',
      textColor: '#ffffff'
    }
  },
  {
    label: 'blog',
    href: '#',
    ariaLabel: 'Blog',
    rotation: 8,
    hoverStyles: {
      bgColor: '#ef4444',
      textColor: '#ffffff'
    }
  },
  {
    label: 'contact',
    href: '#',
    ariaLabel: 'Contact',
    rotation: -8,
    hoverStyles: {
      bgColor: '#8b5cf6',
      textColor: '#ffffff'
    }
  }
]

<BubbleMenu
  logo={<span style={{ fontWeight: 700 }}>RB</span>}
  items={items}
  menuAriaLabel="Toggle navigation"
  menuBg="#ffffff"
  menuContentColor="#111111"
  useFixedPosition={false}
  animationEase="back.out(1.5)"
  animationDuration={0.5}
  staggerDelay={0.12}
/>`,
  code: `import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

type MenuItem = {
  label: string
  href: string
  ariaLabel?: string
  rotation?: number
  hoverStyles?: {
    bgColor?: string
    textColor?: string
  }
}

export type BubbleMenuProps = {
  logo: ReactNode | string
  onMenuClick?: (open: boolean) => void
  className?: string
  style?: CSSProperties
  menuAriaLabel?: string
  menuBg?: string
  menuContentColor?: string
  useFixedPosition?: boolean
  items?: MenuItem[]
  animationEase?: string
  animationDuration?: number
  staggerDelay?: number
}

const DEFAULT_ITEMS: MenuItem[] = [
  {
    label: 'home',
    href: '#',
    ariaLabel: 'Home',
    rotation: -8,
    hoverStyles: {
      bgColor: '#3b82f6',
      textColor: '#ffffff'
    }
  },
  {
    label: 'about',
    href: '#',
    ariaLabel: 'About',
    rotation: 8,
    hoverStyles: {
      bgColor: '#10b981',
      textColor: '#ffffff'
    }
  },
  {
    label: 'projects',
    href: '#',
    ariaLabel: 'Projects',
    rotation: 8,
    hoverStyles: {
      bgColor: '#f59e0b',
      textColor: '#ffffff'
    }
  },
  {
    label: 'blog',
    href: '#',
    ariaLabel: 'Blog',
    rotation: 8,
    hoverStyles: {
      bgColor: '#ef4444',
      textColor: '#ffffff'
    }
  },
  {
    label: 'contact',
    href: '#',
    ariaLabel: 'Contact',
    rotation: -8,
    hoverStyles: {
      bgColor: '#8b5cf6',
      textColor: '#ffffff'
    }
  }
]

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = 'Toggle menu',
  menuBg = '#fff',
  menuContentColor = '#111',
  useFixedPosition = false,
  items,
  animationEase = 'back.out(1.5)',
  animationDuration = 0.5,
  staggerDelay = 0.12
}: BubbleMenuProps) {
  // component implementation
}`,
},
  {
    slug: 'tilt-card',
    name: 'TiltCard',
    category: 'Cards',
    tagline: '3D perspective tilt with glare',
    description:
      'Maps pointer position to rotateX/rotateY springs for a physical tilt, plus a moving radial glare layer for extra depth.',
    preview: TiltCard,
    sourcePath: 'TiltCard.tsx',
    previewBackground: 'grid',
    installCommand: 'npm install framer-motion',
    dependencies: ['framer-motion'],
    props: [
      { name: 'maxTilt', type: 'number', default: '12', description: 'Maximum rotation in degrees.' },
      { name: 'children', type: 'ReactNode', default: '—', description: 'Card content, rendered at a raised z.' },
    ],
    usage: `import TiltCard from './TiltCard'

<TiltCard>
  <h4>Tilt</h4>
  <p>Responds to cursor position in 3D.</p>
</TiltCard>`,
    code: `import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(y, [0, 1], [12, -12]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-12, 12]), { stiffness: 200, damping: 20 })

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }

  return (
    <div style={{ perspective: 800 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => { x.set(0.5); y.set(0.5) }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="rounded-xl border border-white/10 bg-neutral-900 p-6"
      >
        <div style={{ transform: 'translateZ(40px)' }}>{children}</div>
      </motion.div>
    </div>
  )
}`,
  },

  

  {
  id: 'g7n4k2',
  slug: 'gooey-nav',
  name: 'GooeyNav',
  category: 'Tabs',
  tagline: 'A fluid navigation menu with gooey particle transitions.',
  description:
    'An animated navigation menu with a gooey active state, particle bursts, configurable animation timing, particle distance, colors, and active item selection.',
  preview: GooeyNav,
    sourcePath: 'GooeyNav.tsx',
  previewBackground: 'plain',
  previewFill: true,

  dependencies: [],

  props: [
    {
      name: 'items',
      type: 'GooeyNavItem[]',
      default: '—',
      description: 'Navigation items containing a label and destination URL.'
    },
    {
      name: 'animationTime',
      type: 'number',
      default: '600',
      description: 'Duration of the gooey particle animation in milliseconds.'
    },
    {
      name: 'particleCount',
      type: 'number',
      default: '15',
      description: 'Number of particles generated during the transition.'
    },
    {
      name: 'particleDistances',
      type: '[number, number]',
      default: '[90, 10]',
      description: 'Starting and ending particle distances.'
    },
    {
      name: 'particleR',
      type: 'number',
      default: '100',
      description: 'Controls the particle rotation radius.'
    },
    {
      name: 'timeVariance',
      type: 'number',
      default: '300',
      description: 'Adds timing variation to individual particles.'
    },
    {
      name: 'colors',
      type: 'number[]',
      default: '[1, 2, 3, 1, 2, 3, 1, 4]',
      description: 'Color variable indexes used by the particle animation.'
    },
    {
      name: 'initialActiveIndex',
      type: 'number',
      default: '0',
      description: 'Index of the navigation item active when the component loads.'
    }
  ],

  usage: `import GooeyNav from './GooeyNav'

const items = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
]

<GooeyNav
  items={items}
  particleCount={15}
  particleDistances={[90, 10]}
  particleR={100}
  initialActiveIndex={0}
  animationTime={600}
  timeVariance={300}
  colors={[1, 2, 3, 1, 2, 3, 1, 4]}
/>`,

  code: `import React, { useRef, useEffect, useState } from 'react';

interface GooeyNavItem {
  label: string;
  href: string;
}

export interface GooeyNavProps {
  items: GooeyNavItem[];
  animationTime?: number;
  particleCount?: number;
  particleDistances?: [number, number];
  particleR?: number;
  timeVariance?: number;
  colors?: number[];
  initialActiveIndex?: number;
}

const GooeyNav: React.FC<GooeyNavProps> = ({
  items,
  animationTime = 600,
  particleCount = 15,
  particleDistances = [90, 10],
  particleR = 100,
  timeVariance = 300,
  colors = [1, 2, 3, 1, 2, 3, 1, 4],
  initialActiveIndex = 0
}) => {
  // Component implementation...
};

export default GooeyNav;`
},

  {
  name: 'BounceCards',
  slug: 'bounce-cards',
  category: 'Cards',
  tagline: 'Elastic stacked cards with interactive hover movement',
  description:
    'A GSAP-powered card stack that uses elastic entrance animations and optional sibling pushing interactions when hovering over individual cards.',
  preview: BounceCards,
    sourcePath: 'BounceCards.tsx',
  previewBackground: 'plain',
  dependencies: ['gsap'],

  props: [
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional classes for the card container.',
    },
    {
      name: 'images',
      type: 'string[]',
      default: '[]',
      description: 'Array of image URLs displayed inside the cards.',
    },
    {
      name: 'containerWidth',
      type: 'number',
      default: '400',
      description: 'Width of the card stack container.',
    },
    {
      name: 'containerHeight',
      type: 'number',
      default: '400',
      description: 'Height of the card stack container.',
    },
    {
      name: 'animationDelay',
      type: 'number',
      default: '0.5',
      description: 'Delay before the entrance animation begins.',
    },
    {
      name: 'animationStagger',
      type: 'number',
      default: '0.06',
      description: 'Stagger delay between each card entrance.',
    },
    {
      name: 'easeType',
      type: 'string',
      default: "'elastic.out(1, 0.8)'",
      description: 'GSAP easing used for the entrance animation.',
    },
    {
      name: 'transformStyles',
      type: 'string[]',
      default: 'preset transforms',
      description: 'Transform values controlling each card position and rotation.',
    },
    {
      name: 'enableHover',
      type: 'boolean',
      default: 'false',
      description: 'Pushes surrounding cards away when hovering over a card.',
    },
  ],

  usage: `import BounceCards from './BounceCards'

const images = [
  "/assets/monkey.jpg"
  'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46',
  'https://images.unsplash.com/photo-1456926631375-92c8ce872def',
  'https://images.unsplash.com/photo-1589656966895-2f33e7653819',
  'https://images.unsplash.com/photo-1535338454770-8be927b5a00b',
]

const transformStyles = [
  'rotate(5deg) translate(-150px)',
  'rotate(0deg) translate(-70px)',
  'rotate(-5deg)',
  'rotate(5deg) translate(70px)',
  'rotate(-5deg) translate(150px)'
]

<BounceCards
  className="custom-bounceCards"
  images={images}
  containerWidth={500}
  containerHeight={250}
  animationDelay={1}
  animationStagger={0.08}
  easeType="elastic.out(1, 0.5)"
  transformStyles={transformStyles}
  enableHover={false}
/>`,

  code: `import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface BounceCardsProps {
  className?: string
  images?: string[]
  containerWidth?: number
  containerHeight?: number
  animationDelay?: number
  animationStagger?: number
  easeType?: string
  transformStyles?: string[]
  enableHover?: boolean
}

export default function BounceCards({
  className = '',
  images = [],
  containerWidth = 400,
  containerHeight = 400,
  animationDelay = 0.5,
  animationStagger = 0.06,
  easeType = 'elastic.out(1, 0.8)',
  transformStyles = [
    'rotate(10deg) translate(-170px)',
    'rotate(5deg) translate(-85px)',
    'rotate(-3deg)',
    'rotate(-10deg) translate(85px)',
    'rotate(2deg) translate(170px)'
  ],
  enableHover = false
}: BounceCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.card',
        { scale: 0 },
        {
          scale: 1,
          stagger: animationStagger,
          ease: easeType,
          delay: animationDelay
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [animationDelay, animationStagger, easeType])

  const getNoRotationTransform = (transformStr: string): string => {
    const hasRotate = /rotate\\([\\s\\S]*?\\)/.test(transformStr)

    if (hasRotate) {
      return transformStr.replace(/rotate\\([\\s\\S]*?\\)/, 'rotate(0deg)')
    }

    if (transformStr === 'none') {
      return 'rotate(0deg)'
    }

    return \`\${transformStr} rotate(0deg)\`
  }

  const getPushedTransform = (
    baseTransform: string,
    offsetX: number
  ): string => {
    const translateRegex = /translate\\(([-0-9.]+)px\\)/
    const match = baseTransform.match(translateRegex)

    if (match) {
      const currentX = parseFloat(match[1])
      const newX = currentX + offsetX

      return baseTransform.replace(
        translateRegex,
        \`translate(\${newX}px)\`
      )
    }

    return baseTransform === 'none'
      ? \`translate(\${offsetX}px)\`
      : \`\${baseTransform} translate(\${offsetX}px)\`
  }

  const pushSiblings = (hoveredIdx: number) => {
    const q = gsap.utils.selector(containerRef)

    if (!enableHover || !containerRef.current) return

    images.forEach((_, i) => {
      const selector = q(\`.card-\${i}\`)
      gsap.killTweensOf(selector)

      const baseTransform = transformStyles[i] || 'none'

      if (i === hoveredIdx) {
        gsap.to(selector, {
          transform: getNoRotationTransform(baseTransform),
          duration: 0.4,
          ease: 'back.out(1.4)',
          overwrite: 'auto'
        })
      } else {
        const offsetX = i < hoveredIdx ? -160 : 160
        const pushedTransform = getPushedTransform(
          baseTransform,
          offsetX
        )

        const distance = Math.abs(hoveredIdx - i)

        gsap.to(selector, {
          transform: pushedTransform,
          duration: 0.4,
          ease: 'back.out(1.4)',
          delay: distance * 0.05,
          overwrite: 'auto'
        })
      }
    })
  }

  const resetSiblings = () => {
    if (!enableHover || !containerRef.current) return

    const q = gsap.utils.selector(containerRef)

    images.forEach((_, i) => {
      const selector = q(\`.card-\${i}\`)
      gsap.killTweensOf(selector)

      gsap.to(selector, {
        transform: transformStyles[i] || 'none',
        duration: 0.4,
        ease: 'back.out(1.4)',
        overwrite: 'auto'
      })
    })
  }

  return (
    <div
      ref={containerRef}
      className={\`relative flex items-center justify-center \${className}\`}
      style={{
        width: containerWidth,
        height: containerHeight
      }}
    >
      {images.map((src, idx) => (
        <div
          key={idx}
          className={\`card card-\${idx} absolute w-[200px] aspect-square border-8 border-white rounded-[30px] overflow-hidden\`}
          style={{
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
            transform: transformStyles[idx] || 'none'
          }}
          onMouseEnter={() => pushSiblings(idx)}
          onMouseLeave={resetSiblings}
        >
          <img
            className="w-full h-full object-cover"
            src={src}
            alt={\`card-\${idx}\`}
          />
        </div>
      ))}
    </div>
  )
}`,

  previewProps: {
    images: [
      'https://picsum.photos/400/400?grayscale',
      'https://picsum.photos/500/500?grayscale',
      'https://picsum.photos/600/600?grayscale',
      'https://picsum.photos/700/700?grayscale',
      'https://picsum.photos/300/300?grayscale'
    ],
    containerWidth: 500,
    containerHeight: 250,
    animationDelay: 0.5,
    animationStagger: 0.08,
    easeType: 'elastic.out(1, 0.5)',
    transformStyles: [
      'rotate(5deg) translate(-150px)',
      'rotate(0deg) translate(-70px)',
      'rotate(-5deg)',
      'rotate(5deg) translate(70px)',
      'rotate(-5deg) translate(150px)'
    ],
    enableHover: true
  }
},
  {
    slug: 'stagger-list',
    name: 'StaggerList',
    category: 'Animations',
    tagline: 'Choreographed list entrance',
    description:
      'Uses Framer Motion variants and staggerChildren to bring list items in one after another, replaying whenever the list re-enters the viewport.',
    preview: StaggerList,
    sourcePath: 'StaggerList.tsx',
    previewBackground: 'grid',
    installCommand: 'npm install framer-motion',
    dependencies: ['framer-motion'],
    props: [
      { name: 'items', type: 'string[]', default: '[]', description: 'Items to render.' },
      { name: 'staggerDelay', type: 'number', default: '0.1', description: 'Delay between each item, in seconds.' },
    ],
    usage: `import StaggerList from './StaggerList'

<StaggerList items={['Design tokens', 'Component API', 'Ship it']} />`,
    code: `import { motion } from 'framer-motion'

interface StaggerListProps {
  items: string[]
  staggerDelay?: number
}

export default function StaggerList({ items, staggerDelay = 0.1 }: StaggerListProps) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: '-10%' }}
      variants={{ show: { transition: { staggerChildren: staggerDelay } } }}
      className="space-y-2.5"
    >
      {items.map((item) => (
        <motion.li
          key={item}
          variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-lg border border-white/10 bg-neutral-900 px-3.5 py-2.5 text-sm"
        >
          {item}
        </motion.li>
      ))}
    </motion.ul>
  )
}`,
  },
  {
    slug: 'infinite-marquee',
    name: 'InfiniteMarquee',
    category: 'Effects',
    tagline: 'Seamless scrolling row',
    description:
      'Duplicates its children once and animates the doubled track left by exactly 50%, producing a loop with no visible seam. Pauses respect reduced-motion settings.',
    preview: InfiniteMarquee,
    sourcePath: 'InfiniteMarquee.tsx',
    previewBackground: 'plain',
    installCommand: 'npm install clsx',
    dependencies: [],
    props: [
      { name: 'items', type: 'string[]', default: '[]', description: 'Items to loop through.' },
      { name: 'speed', type: 'number', default: '32', description: 'Full loop duration in seconds.' },
    ],
    usage: `import InfiniteMarquee from './InfiniteMarquee'

<InfiniteMarquee items={['Accessible', 'Typed', 'Fast']} />`,
    code: `const tags = ['Accessible', 'Typed', 'Tree-shakeable', 'Themeable']

export default function InfiniteMarquee() {
  const loop = [...tags, ...tags]
  return (
    <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-3">
        {loop.map((tag, i) => (
          <span key={i} className="shrink-0 rounded-full border border-white/10 bg-neutral-900 px-4 py-2 text-sm">
            {tag}
          </span>
        ))}
      </div>
      <style>{\`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      \`}</style>
    </div>
  )
}`,
  },
  {
    slug: 'glitch-text',
    name: 'GlitchText',
    category: 'Effects',
    tagline: 'RGB-split hover glitch',
    description:
      'Two duplicate text layers in cyan and red are clipped and offset on a stepped keyframe animation, triggered on hover for a short digital-glitch burst.',
    preview: GlitchText,
    sourcePath: 'GlitchText.tsx',
    previewBackground: 'grid',
    installCommand: 'npm install clsx',
    dependencies: [],
    props: [
      { name: 'children', type: 'ReactNode', default: '—', description: 'Text to glitch on hover.' },
    ],
    usage: `import GlitchText from './GlitchText'

<GlitchText>SYSTEM.OK</GlitchText>`,
    code: `export default function GlitchText({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative select-none font-semibold">
      <span className="relative z-10">{children}</span>
      <span className="absolute left-0 top-0 z-0 text-cyan-400 opacity-0 group-hover:opacity-80 group-hover:[animation:glitch-1_0.35s_steps(2)_infinite]">
        {children}
      </span>
      <span className="absolute left-0 top-0 z-0 text-red-400 opacity-0 group-hover:opacity-80 group-hover:[animation:glitch-2_0.35s_steps(2)_infinite]">
        {children}
      </span>
      <style>{\`
        @keyframes glitch-1 {
          0% { transform: translate(0,0); clip-path: inset(0 0 60% 0); }
          50% { transform: translate(-3px,1px); clip-path: inset(20% 0 30% 0); }
          100% { transform: translate(2px,-1px); clip-path: inset(60% 0 5% 0); }
        }
        @keyframes glitch-2 {
          0% { transform: translate(0,0); clip-path: inset(40% 0 10% 0); }
          50% { transform: translate(3px,-1px); clip-path: inset(5% 0 70% 0); }
          100% { transform: translate(-2px,1px); clip-path: inset(70% 0 5% 0); }
        }
      \`}</style>
    </div>
  )
}`,
  },
  {
    slug: 'floating-dock',
    name: 'FloatingDock',
    category: 'Navigation',
    tagline: 'macOS-style magnifying dock',
    description:
      'Icons scale up on hover and lift slightly, with neighboring icons growing a smaller amount to mimic the magnification curve of a physical dock.',
    preview: FloatingDock,
    sourcePath: 'FloatingDock.tsx',
    previewBackground: 'plain',
    new: true,
    installCommand: 'npm install framer-motion lucide-react',
    dependencies: ['framer-motion', 'lucide-react'],
    props: [
      { name: 'items', type: '{ icon, label }[]', default: '[]', description: 'Icons and labels to render.' },
    ],
    usage: `import FloatingDock from './FloatingDock'
import { Home, Search, Settings } from 'lucide-react'

<FloatingDock items={[
  { icon: Home, label: 'Home' },
  { icon: Search, label: 'Search' },
  { icon: Settings, label: 'Settings' },
]} />`,
    code: `import { useState } from 'react'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface DockItem {
  icon: LucideIcon
  label: string
}

export default function FloatingDock({ items }: { items: DockItem[] }) {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-neutral-900 px-3 py-2.5">
      {items.map((item, i) => {
        const isHovered = hovered === i
        const isNeighbor = hovered !== null && Math.abs(hovered - i) === 1
        return (
          <motion.button
            key={item.label}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            animate={{ scale: isHovered ? 1.5 : isNeighbor ? 1.15 : 1, y: isHovered ? -6 : 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 18 }}
            className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-800"
            aria-label={item.label}
          >
            <item.icon size={16} />
          </motion.button>
        )
      })}
    </div>
  )
}`,
  },
  {
    slug: 'underline-tabs',
    name: 'UnderlineTabs',
    category: 'Navigation',
    tagline: 'Shared-layout animated underline',
    description:
      'Uses a Framer Motion layoutId so the active underline glides between tabs instead of jumping, with a natural spring on release.',
    preview: UnderlineTabs,
    sourcePath: 'UnderlineTabs.tsx',
    previewBackground: 'plain',
    installCommand: 'npm install framer-motion',
    dependencies: ['framer-motion'],
    props: [
      { name: 'tabs', type: 'string[]', default: '[]', description: 'Tab labels.' },
      { name: 'defaultIndex', type: 'number', default: '0', description: 'Initially active tab.' },
    ],
    usage: `import UnderlineTabs from './UnderlineTabs'

<UnderlineTabs tabs={['Preview', 'Code', 'Props']} />`,
    code: `import { useState } from 'react'
import { motion } from 'framer-motion'

export default function UnderlineTabs({ tabs }: { tabs: string[] }) {
  const [active, setActive] = useState(0)
  return (
    <div className="flex gap-6 border-b border-white/10">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          onClick={() => setActive(i)}
          className={\`relative pb-3 text-sm \${active === i ? 'text-white' : 'text-neutral-500'}\`}
        >
          {tab}
          {active === i && (
            <motion.span
              layoutId="tab-underline"
              className="absolute -bottom-px left-0 right-0 h-[2px] rounded-full bg-violet-400"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
        </button>
      ))}
    </div>
  )
}`,
  },
  
  {
  slug: 'ripple-distortion',
  name: 'RippleDistortion',
  category: 'Effects',
  tagline: 'Interactive image ripple distortion',
  description:
    'A GPU-powered image distortion effect that creates expanding ripple waves from pointer movement and clicks with adjustable swirl, displacement, dispersion, tint, glint, and grayscale effects.',
  preview: RippleDistortion,
    sourcePath: 'RippleDistortion.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',

  dependencies: ['ogl'],

  props: [
    {
      name: 'src',
      type: 'string',
      default: 'default image',
      description: 'Image displayed inside the distortion effect.',
    },
    {
      name: 'brushSize',
      type: 'number',
      default: '150',
      description: 'Size of each ripple brush.',
    },
    {
      name: 'strength',
      type: 'number',
      default: '0.2',
      description: 'Controls the displacement strength.',
    },
    {
      name: 'swirl',
      type: 'number',
      default: '1',
      description: 'Controls the amount of rotational distortion.',
    },
    {
      name: 'rings',
      type: 'number',
      default: '4',
      description: 'Controls the number of visible ripple rings.',
    },
    {
      name: 'spread',
      type: 'number',
      default: '5',
      description: 'Controls how far each ripple expands.',
    },
    {
      name: 'fade',
      type: 'number',
      default: '3',
      description: 'Controls how quickly ripples disappear.',
    },
    {
      name: 'spacing',
      type: 'number',
      default: '15',
      description: 'Minimum pointer movement required to create another ripple.',
    },
    {
      name: 'dispersion',
      type: 'number',
      default: '0',
      description: 'Controls RGB chromatic dispersion.',
    },
    {
      name: 'glint',
      type: 'number',
      default: '0',
      description: 'Controls the reflective highlight effect.',
    },
    {
      name: 'tint',
      type: 'string',
      default: "'#a855f7'",
      description: 'Color applied to distorted areas.',
    },
    {
      name: 'tintAmount',
      type: 'number',
      default: '0.1',
      description: 'Controls the strength of the tint.',
    },
    {
      name: 'grayscale',
      type: 'boolean',
      default: 'true',
      description: 'Renders the image with a grayscale treatment.',
    },
    {
      name: 'highlightColor',
      type: 'string',
      default: "'#ffffff'",
      description: 'Color used for the reflective glint.',
    },
    {
      name: 'trigger',
      type: "'hover' | 'click' | 'both'",
      default: "'hover'",
      description: 'Controls whether ripples are created from hover movement, clicks, or both.',
    },
    {
      name: 'clickStrength',
      type: 'number',
      default: '2',
      description: 'Strength multiplier for click-generated ripples.',
    },
    {
      name: 'quality',
      type: "'low' | 'medium' | 'high'",
      default: "'low'",
      description: 'Controls the resolution of the displacement buffer.',
    },
    {
      name: 'enabled',
      type: 'boolean',
      default: 'true',
      description: 'Enables or disables pointer interaction.',
    },
  ],

  usage: `
<RippleDistortion
  src="https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=3416&auto=format&fit=crop"
  brushSize={150}
  strength={0.2}
  swirl={1}
  rings={4}
  spread={5}
  fade={3}
  dispersion={0.15}
  glint={0.4}
  tint="#a855f7"
  tintAmount={0.1}
  grayscale
  trigger="both"
  clickStrength={2}
  quality="medium"
/>
`,

  code: `
import RippleDistortion from './RippleDistortion'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <RippleDistortion
        brushSize={150}
        strength={0.2}
        swirl={1}
        rings={4}
        spread={5}
        fade={3}
        dispersion={0.15}
        glint={0.4}
        tint="#a855f7"
        tintAmount={0.1}
        grayscale
        trigger="both"
        clickStrength={2}
        quality="medium"
      />
    </div>
  )
}
`,
},
  {
  slug: 'particle-text',
  name: 'ParticleText',
  category: 'Text',
  tagline: 'Interactive text made from particles',
  description:
    'A canvas-based particle typography effect that scatters and gathers text with mouse repulsion, glowing particles, idle motion, and configurable animation triggers.',
  preview: ParticleText,
    sourcePath: 'ParticleText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'No package to install',

  dependencies: [],

  props: [
    {
      name: 'text',
      type: 'string',
      default: "'React Bits'",
      description: 'Text rendered using particles.',
    },
    {
      name: 'particleSize',
      type: 'number',
      default: '2',
      description: 'Size of each particle.',
    },
    {
      name: 'density',
      type: 'number',
      default: '4',
      description: 'Controls the spacing between sampled particles.',
    },
    {
      name: 'color',
      type: 'string',
      default: "'#ffffff'",
      description: 'Base particle color.',
    },
    {
      name: 'highlightColor',
      type: 'string',
      default: "'#8b5cf6'",
      description: 'Highlight color blended across the particle text.',
    },
    {
      name: 'scatter',
      type: 'number',
      default: '180',
      description: 'Distance particles travel when scattered.',
    },
    {
      name: 'gatherDuration',
      type: 'number',
      default: '1600',
      description: 'Duration of the particle gathering animation in milliseconds.',
    },
    {
      name: 'stagger',
      type: 'number',
      default: '420',
      description: 'Delay between particles gathering.',
    },
    {
      name: 'pointerRepel',
      type: 'number',
      default: '40',
      description: 'Strength of the mouse repulsion effect.',
    },
    {
      name: 'repelRadius',
      type: 'number',
      default: '120',
      description: 'Radius around the pointer affected by repulsion.',
    },
    {
      name: 'idleDrift',
      type: 'number',
      default: '0.7',
      description: 'Amount of subtle particle movement while idle.',
    },
    {
      name: 'trigger',
      type: "'mount' | 'hover' | 'click'",
      default: "'mount'",
      description: 'Controls when the scatter-to-text animation is triggered.',
    },
    {
      name: 'fontSize',
      type: 'number | string',
      default: "'clamp(3rem, 12vw, 8rem)'",
      description: 'Font size used to generate the particle text.',
    },
    {
      name: 'fontWeight',
      type: 'number | string',
      default: '800',
      description: 'Font weight used when sampling the text.',
    },
    {
      name: 'fontFamily',
      type: 'string',
      default: "'inherit'",
      description: 'Font family used to generate the particle shape.',
    },
    {
      name: 'glow',
      type: 'boolean',
      default: 'true',
      description: 'Enables the particle glow effect.',
    },
  ],

  usage: `
<ParticleText
  text="Dev Bits"
  particleSize={2}
  density={4}
  color="#ffffff"
  highlightColor="#8b5cf6"
  scatter={180}
  pointerRepel={40}
  repelRadius={120}
  trigger="mount"
  glow
/>
`,

  code: `
import ParticleText from './ParticleText'

export default function Example() {
  return (
    <div className="h-[300px] w-full">
      <ParticleText
        text="Dev Bits"
        particleSize={2}
        density={4}
        color="#ffffff"
        highlightColor="#8b5cf6"
        scatter={180}
        pointerRepel={40}
        repelRadius={120}
        trigger="mount"
        glow
      />
    </div>
  )
}
`,
},
{
  slug: 'split-flap-text',
  name: 'SplitFlapText',
  category: 'Text',
  tagline: 'Animated split-flap display text',
  description:
    'A configurable split-flap typography effect that cycles through phrases with mechanical character flips, staggered animation, custom character sets, looping, and adjustable tile styling.',
  preview: SplitFlapText,
    sourcePath: 'SplitFlapText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'No package to install',

  dependencies: [],

  props: [
    {
      name: 'words',
      type: 'string[]',
      default: "['LAUNCH READY', 'SYNC ONLINE', 'SIGNAL LIVE']",
      description: 'Phrases cycled through by the split-flap display.',
    },
    {
      name: 'text',
      type: 'string',
      default: 'undefined',
      description: 'Displays a single phrase instead of cycling through the words array.',
    },
    {
      name: 'flipDuration',
      type: 'number',
      default: '0.12',
      description: 'Duration of each individual character flip in seconds.',
    },
    {
      name: 'stagger',
      type: 'number',
      default: '0.06',
      description: 'Delay between the start of each character animation in seconds.',
    },
    {
      name: 'cycleDelay',
      type: 'number',
      default: '2400',
      description: 'Delay before switching to the next phrase in milliseconds.',
    },
    {
      name: 'charset',
      type: "'alpha' | 'alphanumeric' | 'numeric' | string",
      default: "'alphanumeric'",
      description: 'Character set used when generating intermediate flip characters.',
    },
    {
      name: 'flipsPerChar',
      type: 'number',
      default: '8',
      description: 'Number of random character flips performed before reaching the target character.',
    },
    {
      name: 'tileColor',
      type: 'string',
      default: "'#111827'",
      description: 'Background color of each split-flap tile.',
    },
    {
      name: 'textColor',
      type: 'string',
      default: "'#f8fafc'",
      description: 'Color of the characters displayed on the tiles.',
    },
    {
      name: 'tileRadius',
      type: 'number | string',
      default: '8',
      description: 'Border radius applied to each tile.',
    },
    {
      name: 'gap',
      type: 'number | string',
      default: '6',
      description: 'Spacing between split-flap tiles.',
    },
    {
      name: 'fontSize',
      type: 'number | string',
      default: '52',
      description: 'Font size of the split-flap characters.',
    },
    {
      name: 'loop',
      type: 'boolean',
      default: 'true',
      description: 'Controls whether the phrase cycle continues indefinitely.',
    },
    {
      name: 'padTo',
      type: 'number',
      default: '12',
      description: 'Minimum number of character tiles reserved for the display.',
    },
  ],

  usage: `
<SplitFlapText
  words={[
    'LAUNCH READY',
    'SYNC ONLINE',
    'SIGNAL LIVE',
  ]}
  flipDuration={0.12}
  stagger={0.06}
  cycleDelay={2400}
  charset="alphanumeric"
  flipsPerChar={8}
  tileColor="#111827"
  textColor="#f8fafc"
  tileRadius={8}
  gap={6}
  fontSize={32}
  loop
  padTo={12}
/>
`,

  code: `
import SplitFlapText from './SplitFlapText'

export default function Example() {
  return (
    <div className="flex h-[300px] w-full items-center justify-center">
      <SplitFlapText
        words={[
          'LAUNCH READY',
          'SYNC ONLINE',
          'SIGNAL LIVE',
        ]}
        flipDuration={0.12}
        stagger={0.06}
        cycleDelay={2400}
        charset="alphanumeric"
        flipsPerChar={8}
        tileColor="#111827"
        textColor="#f8fafc"
        tileRadius={8}
        gap={6}
        fontSize={52}
        loop
        padTo={12}
      />
    </div>
  )
}
`,
},
{
  slug: 'scroll-expand',
  name: 'ScrollExpand',
  category: 'Animations',
  tagline: 'Scroll-driven media expansion',
  description:
    'A scroll-driven media animation that expands an image or video from a compact framed state into a full-screen visual with smooth scaling, rounded corners, overlays, titles, and scroll hints.',
  preview: ScrollExpand,
    sourcePath: 'ScrollExpand.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'No package to install',

  dependencies: [],

  props: [
    {
      name: 'src',
      type: 'string',
      default: "''",
      description: 'Image or video source.',
    },
    {
      name: 'mediaType',
      type: "'image' | 'video'",
      default: "'image'",
      description: 'Controls whether the component renders an image or video.',
    },
    {
      name: 'poster',
      type: 'string',
      default: "''",
      description: 'Poster image used for video media.',
    },
    {
      name: 'alt',
      type: 'string',
      default: "''",
      description: 'Alternative text for image media.',
    },
    {
      name: 'title',
      type: 'string',
      default: "''",
      description: 'Large title displayed over the media before expansion.',
    },
    {
      name: 'scrollHint',
      type: 'string',
      default: "''",
      description: 'Hint displayed near the bottom of the stage.',
    },
    {
      name: 'startWidth',
      type: 'number',
      default: '42',
      description: 'Initial media width as a percentage.',
    },
    {
      name: 'startHeight',
      type: 'number',
      default: '58',
      description: 'Initial media height as a percentage.',
    },
    {
      name: 'startRadius',
      type: 'number',
      default: '24',
      description: 'Initial corner radius in pixels.',
    },
    {
      name: 'endRadius',
      type: 'number',
      default: '0',
      description: 'Corner radius after the media reaches full size.',
    },
    {
      name: 'mediaZoom',
      type: 'number',
      default: '1.35',
      description: 'Initial media zoom level.',
    },
    {
      name: 'scrollDistance',
      type: 'number',
      default: '1.2',
      description: 'Scroll distance required to complete the expansion.',
    },
    {
      name: 'holdDistance',
      type: 'number',
      default: '0.35',
      description: 'Additional scroll distance after the expansion.',
    },
    {
      name: 'smoothing',
      type: 'number',
      default: '0.1',
      description: 'Controls the smoothness of scroll interpolation.',
    },
    {
      name: 'overlayScrim',
      type: 'number',
      default: '0.45',
      description: 'Maximum darkness of the media overlay.',
    },
    {
      name: 'useWindowScroll',
      type: 'boolean',
      default: 'false',
      description: 'Uses the browser window as the scroll container instead of the component.',
    },
    {
      name: 'enabled',
      type: 'boolean',
      default: 'true',
      description: 'Enables or disables the scroll expansion effect.',
    },
    {
      name: 'children',
      type: 'ReactNode',
      default: 'undefined',
      description: 'Optional content revealed over the expanded media.',
    },
  ],

  usage: `
<ScrollExpand
  src="https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2000"
  title="Explore"
  scrollHint="Scroll to expand"
  startWidth={42}
  startHeight={58}
  startRadius={24}
  endRadius={0}
  mediaZoom={1.35}
  scrollDistance={1.2}
  smoothing={0.1}
/>
`,

  code: `
import ScrollExpand from './ScrollExpand'

export default function Example() {
  return (
    <div className="h-[700px] w-full">
      <ScrollExpand
        src="https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2000"
        title="Explore"
        scrollHint="Scroll to expand"
        startWidth={42}
        startHeight={58}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.35}
        scrollDistance={1.2}
        smoothing={0.1}
      />
    </div>
  )
}
`,
},
{
  slug: 'text-loop',
  name: 'TextLoop',
  category: 'Text',
  tagline: 'Animated text flowing along custom paths',
  description:
    'An interactive SVG text loop that continuously animates text along waves, circles, infinity paths, arches, or custom SVG paths with optional ribbon backgrounds and hover controls.',
  preview: TextLoop,
    sourcePath: 'TextLoop.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install gsap',

  dependencies: ['gsap'],

  props: [
    {
      name: 'text',
      type: 'string',
      default: "'React ✦ Bits'",
      description: 'Text displayed along the animated path.',
    },
    {
      name: 'shape',
      type: "'wave' | 'circle' | 'infinity' | 'arch' | 'line'",
      default: "'wave'",
      description: 'Shape of the path followed by the text.',
    },
    {
      name: 'path',
      type: 'string',
      default: 'undefined',
      description: 'Optional custom SVG path used instead of the selected shape.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '90',
      description: 'Animation speed of the text along the path.',
    },
    {
      name: 'direction',
      type: "'forward' | 'reverse'",
      default: "'forward'",
      description: 'Direction in which the text travels along the path.',
    },
    {
      name: 'separator',
      type: 'string',
      default: "'✦'",
      description: 'Character placed between repeated text segments.',
    },
    {
      name: 'curviness',
      type: 'number',
      default: '90',
      description: 'Controls the amount of curvature for generated paths.',
    },
    {
      name: 'fontSize',
      type: 'number',
      default: '46',
      description: 'Font size of the animated text.',
    },
    {
      name: 'fontWeight',
      type: 'number | string',
      default: '800',
      description: 'Font weight of the animated text.',
    },
    {
      name: 'letterSpacing',
      type: 'number',
      default: '2',
      description: 'Spacing between individual letters.',
    },
    {
      name: 'uppercase',
      type: 'boolean',
      default: 'true',
      description: 'Converts the displayed text to uppercase.',
    },
    {
      name: 'color',
      type: 'string',
      default: "'#ffffff'",
      description: 'Color of the animated text.',
    },
    {
      name: 'ribbon',
      type: 'boolean',
      default: 'true',
      description: 'Displays a ribbon behind the text path.',
    },
    {
      name: 'ribbonColor',
      type: 'string',
      default: "'#5227FF'",
      description: 'Color of the ribbon behind the text.',
    },
    {
      name: 'ribbonWidth',
      type: 'number',
      default: '86',
      description: 'Width of the ribbon behind the text.',
    },
    {
      name: 'pauseOnHover',
      type: 'boolean',
      default: 'true',
      description: 'Pauses the animation when the pointer hovers over the component.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to the component.',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      default: '{}',
      description: 'Inline styles applied to the component.',
    },
  ],

  usage: `
<TextLoop
  text="Dev ✦ Bits"
  shape="wave"
  speed={90}
  direction="forward"
  separator="✦"
  curviness={90}
  fontSize={46}
  fontWeight={800}
  letterSpacing={2}
  uppercase
  color="#ffffff"
  ribbon
  ribbonColor="#3B82F6"
  ribbonWidth={86}
  pauseOnHover
/>
`,

  code: `
import TextLoop from './TextLoop'

export default function Example() {
  return (
    <div className="w-full">
      <TextLoop
        text="Dev ✦ Bits"
        shape="wave"
        speed={90}
        direction="forward"
        separator="✦"
        curviness={90}
        fontSize={46}
        fontWeight={800}
        letterSpacing={2}
        uppercase
        color="#ffffff"
        ribbon
        ribbonColor="#3B82F6"
        ribbonWidth={86}
        pauseOnHover
      />
    </div>
  )
}
`,
},
{
  slug: 'warp-text',
  name: 'WarpText',
  category: 'Text',
  tagline: 'Interactive WebGL text distortion',
  description:
    'A WebGL-powered text effect that warps, refracts, and ripples typography with animated noise and pointer interaction using OGL.',
  preview: WarpText,
    sourcePath: 'WrapText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',

  dependencies: ['ogl'],

  props: [
    {
      name: 'text',
      type: 'string',
      default: "'Bend the moment'",
      description: 'Text rendered inside the WebGL canvas.',
    },
    {
      name: 'color',
      type: 'string',
      default: "'#f8f5ff'",
      description: 'Color of the rendered text.',
    },
    {
      name: 'warpStrength',
      type: 'number',
      default: '0.08',
      description: 'Controls the intensity of the ambient text distortion.',
    },
    {
      name: 'warpScale',
      type: 'number',
      default: '1.7',
      description: 'Controls the scale of the procedural warp pattern.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.55',
      description: 'Controls the speed of the animated distortion.',
    },
    {
      name: 'pointerInfluence',
      type: 'number',
      default: '0.42',
      description: 'Controls the radius of the pointer distortion effect.',
    },
    {
      name: 'pointerStrength',
      type: 'number',
      default: '0.38',
      description: 'Controls how strongly the pointer bends the text.',
    },
    {
      name: 'refraction',
      type: 'number',
      default: '0.018',
      description: 'Controls the RGB refraction and chromatic separation.',
    },
    {
      name: 'ripple',
      type: 'boolean',
      default: 'true',
      description: 'Enables the ripple distortion around the pointer.',
    },
    {
      name: 'fontSize',
      type: 'string | number',
      default: "'clamp(3rem, 10vw, 9rem)'",
      description: 'Font size of the rendered text.',
    },
    {
      name: 'fontWeight',
      type: 'string | number',
      default: '800',
      description: 'Font weight of the rendered text.',
    },
    {
      name: 'fontFamily',
      type: 'string',
      default: "'inherit'",
      description: 'Font family used to render the text.',
    },
    {
      name: 'letterSpacing',
      type: 'string | number',
      default: "'-0.06em'",
      description: 'Spacing between characters.',
    },
    {
      name: 'lineHeight',
      type: 'string | number',
      default: '0.9',
      description: 'Line height used when rendering multiple lines.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to the component.',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      default: '{}',
      description: 'Inline styles applied to the component.',
    },
  ],

  usage: `
<WarpText
  text="Bend the moment"
  color="#f8f5ff"
  warpStrength={0.08}
  warpScale={1.7}
  speed={0.55}
  pointerInfluence={0.42}
  pointerStrength={0.38}
  refraction={0.018}
  ripple
  fontSize="clamp(3rem, 10vw, 9rem)"
  fontWeight={800}
  fontFamily="inherit"
  letterSpacing="-0.06em"
  lineHeight={0.9}
/>
`,

  code: `
import WarpText from './WarpText'

export default function Example() {
  return (
    <div className="w-full">
      <WarpText
        text="Explore Beyond"
        color="#f8f5ff"
        warpStrength={0.08}
        warpScale={1.7}
        speed={0.55}
        pointerInfluence={0.42}
        pointerStrength={0.38}
        refraction={0.018}
        ripple
        fontSize="clamp(3rem, 10vw, 9rem)"
        fontWeight={800}
        fontFamily="inherit"
        letterSpacing="-0.06em"
        lineHeight={0.9}
      />
    </div>
  )
}
`,
},
{
  slug: 'accordion-gallery',
  name: 'AccordionGallery',
  category: 'Galleries',
  tagline: 'Interactive image accordion gallery',
  description:
    'A responsive image gallery with expandable panels, hover or click interactions, parallax movement, tilt effects, animated labels, grayscale transitions, and horizontal or vertical layouts.',
  preview: AccordionGallery,
    sourcePath: 'AccordionGallery.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install gsap',

  dependencies: ['gsap'],

  props: [
    {
      name: 'items',
      type: 'AccordionGalleryItem[]',
      default: 'default gallery items',
      description: 'Images, labels, links, and alt text displayed in the gallery.',
    },
    {
      name: 'defaultIndex',
      type: 'number',
      default: '2',
      description: 'Index of the panel that is active when the gallery loads.',
    },
    {
      name: 'accentColor',
      type: 'string',
      default: "'#ffffff'",
      description: 'Accent color used for the active panel indicator and focus state.',
    },
    {
      name: 'overlayColor',
      type: 'string',
      default: "'#060010'",
      description: 'Color used for the image overlay gradient.',
    },
    {
      name: 'textColor',
      type: 'string',
      default: "'#ffffff'",
      description: 'Color of the image panel labels.',
    },
    {
      name: 'height',
      type: 'number',
      default: '460',
      description: 'Height of the gallery in pixels.',
    },
    {
      name: 'gap',
      type: 'number',
      default: '10',
      description: 'Gap between gallery panels in pixels.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '16',
      description: 'Border radius of each gallery panel in pixels.',
    },
    {
      name: 'expandRatio',
      type: 'number',
      default: '0.52',
      description: 'Controls how much the active panel expands relative to inactive panels.',
    },
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description: 'Controls whether the gallery expands horizontally or vertically.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '0.6',
      description: 'Duration of the panel expansion animation in seconds.',
    },
    {
      name: 'ease',
      type: 'string',
      default: "'power3.out'",
      description: 'GSAP easing function used for panel animations.',
    },
    {
      name: 'parallax',
      type: 'number',
      default: '0.5',
      description: 'Controls the amount of image parallax movement.',
    },
    {
      name: 'tilt',
      type: 'number',
      default: '8',
      description: 'Controls the 3D tilt angle of inactive panels.',
    },
    {
      name: 'stagger',
      type: 'number',
      default: '0.06',
      description: 'Stagger delay used when animating panel labels.',
    },
    {
      name: 'trigger',
      type: "'hover' | 'click'",
      default: "'hover'",
      description: 'Controls whether panels activate on hover or click.',
    },
    {
      name: 'showLabels',
      type: 'boolean',
      default: 'true',
      description: 'Shows or hides the image labels.',
    },
    {
      name: 'grayscale',
      type: 'boolean',
      default: 'true',
      description: 'Applies grayscale to inactive gallery images.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to the gallery container.',
    },
  ],

  usage: `
<AccordionGallery
  items={[
    {
      image: 'https://picsum.photos/id/1015/900/1200',
      label: 'Canyon',
      link: '#',
    },
    {
      image: 'https://picsum.photos/id/1018/900/1200',
      label: 'Ridgeline',
      link: '#',
    },
    {
      image: 'https://picsum.photos/id/1039/900/1200',
      label: 'Falls',
      link: '#',
    },
    {
      image: 'https://picsum.photos/id/1043/900/1200',
      label: 'Harbour',
      link: '#',
    },
    {
      image: 'https://picsum.photos/id/1044/900/1200',
      label: 'Skyline',
      link: '#',
    },
  ]}
  defaultIndex={2}
  accentColor="#ffffff"
  overlayColor="#060010"
  textColor="#ffffff"
  height={460}
  gap={10}
  radius={16}
  expandRatio={0.52}
  orientation="horizontal"
  duration={0.6}
  ease="power3.out"
  parallax={0.5}
  tilt={8}
  stagger={0.06}
  trigger="hover"
  showLabels
  grayscale
/>
`,

  code: `
import AccordionGallery from './AccordionGallery'

const items = [
  {
    image: 'https://picsum.photos/id/1015/900/1200',
    label: 'Canyon',
    link: '#',
  },
  {
    image: 'https://picsum.photos/id/1018/900/1200',
    label: 'Ridgeline',
    link: '#',
  },
  {
    image: 'https://picsum.photos/id/1039/900/1200',
    label: 'Falls',
    link: '#',
  },
  {
    image: 'https://picsum.photos/id/1043/900/1200',
    label: 'Harbour',
    link: '#',
  },
  {
    image: 'https://picsum.photos/id/1044/900/1200',
    label: 'Skyline',
    link: '#',
  },
]

export default function Example() {
  return (
    <div className="w-full">
      <AccordionGallery
        items={items}
        defaultIndex={2}
        height={460}
        gap={10}
        radius={16}
        expandRatio={0.52}
        orientation="horizontal"
        duration={0.6}
        parallax={0.5}
        tilt={8}
        trigger="hover"
        showLabels
        grayscale
      />
    </div>
  )
}
`,
},
{
  slug: 'antigravity',
  name: 'Antigravity',
  category: 'Backgrounds',
  tagline: 'Interactive gravitational particle field',
  description:
    'A Three.js particle field where particles orbit around a magnetic cursor point with configurable waves, depth, rotation, pulsing, particle shapes, and automatic animation.',

  preview: Antigravity,
    sourcePath: 'Antigravity.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install three @react-three/fiber',

  dependencies: ['three', '@react-three/fiber'],

  props: [
    {
      name: 'count',
      type: 'number',
      default: '300',
      description: 'Number of particles rendered in the field.',
    },
    {
      name: 'magnetRadius',
      type: 'number',
      default: '10',
      description: 'Radius around the cursor where particles are attracted into the gravitational field.',
    },
    {
      name: 'ringRadius',
      type: 'number',
      default: '10',
      description: 'Radius of the particle ring formed around the cursor.',
    },
    {
      name: 'waveSpeed',
      type: 'number',
      default: '0.4',
      description: 'Speed of the wave motion applied to particles around the ring.',
    },
    {
      name: 'waveAmplitude',
      type: 'number',
      default: '1',
      description: 'Strength of the particle wave displacement.',
    },
    {
      name: 'particleSize',
      type: 'number',
      default: '2',
      description: 'Base scale of each particle.',
    },
    {
      name: 'lerpSpeed',
      type: 'number',
      default: '0.1',
      description: 'Interpolation speed controlling how quickly particles follow their target positions.',
    },
    {
      name: 'color',
      type: 'string',
      default: '"#3B82F6"',
      description: 'Color applied to all particles.',
    },
    {
      name: 'autoAnimate',
      type: 'boolean',
      default: 'false',
      description: 'Automatically moves the gravitational point when the pointer is inactive.',
    },
    {
      name: 'particleVariance',
      type: 'number',
      default: '1',
      description: 'Controls variation in particle pulsing.',
    },
    {
      name: 'rotationSpeed',
      type: 'number',
      default: '0',
      description: 'Rotation speed applied to the gravitational field.',
    },
    {
      name: 'depthFactor',
      type: 'number',
      default: '1',
      description: 'Multiplier controlling particle depth movement.',
    },
    {
      name: 'pulseSpeed',
      type: 'number',
      default: '3',
      description: 'Speed of particle size pulsing.',
    },
    {
      name: 'particleShape',
      type: "'capsule' | 'sphere' | 'box' | 'tetrahedron'",
      default: "'capsule'",
      description: 'Geometry used for each particle.',
    },
    {
      name: 'fieldStrength',
      type: 'number',
      default: '10',
      description: 'Controls the strength of particle variation around the gravitational field.',
    },
  ],

  usage: `
<Antigravity
  count={300}
  magnetRadius={10}
  ringRadius={10}
  waveSpeed={0.4}
  waveAmplitude={1}
  particleSize={2}
  color="#3B82F6"
  autoAnimate
  particleShape="capsule"
/>
`,

  code: `
import Antigravity from './Antigravity'

export default function Example() {
  return (
    <div className="h-screen w-full">
      <Antigravity
        count={300}
        magnetRadius={10}
        ringRadius={10}
        waveSpeed={0.4}
        waveAmplitude={1}
        particleSize={2}
        color="#3B82F6"
        autoAnimate
        particleShape="capsule"
      />
    </div>
  )
}
`,
},
{
  slug: 'aurora',
  name: 'Aurora',
  category: 'Backgrounds',
  tagline: 'Animated WebGL aurora background',
  description:
    'A GPU-powered aurora effect with animated noise, customizable color stops, blending, amplitude, speed, and light-mode rendering.',
  preview: Aurora,
    sourcePath: 'Aurora.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',
  dependencies: ['ogl'],

  props: [
    {
      name: 'colorStops',
      type: 'string[]',
      default: "['#ff6427', '#7cff67', '#27e2ff']",
      description: 'Three colors used to create the aurora gradient.',
    },
    {
      name: 'amplitude',
      type: 'number',
      default: '1.0',
      description: 'Controls the vertical intensity of the aurora waves.',
    },
    {
      name: 'blend',
      type: 'number',
      default: '0.5',
      description: 'Controls the softness and blending of the aurora edges.',
    },
    {
      name: 'time',
      type: 'number',
      default: 'auto',
      description: 'Overrides the animated time value when provided.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '1.0',
      description: 'Controls the animation speed.',
    },
    {
      name: 'lightMode',
      type: 'boolean',
      default: 'false',
      description: 'Switches the aurora into a bright light-mode rendering.',
    },
  ],

  usage: `import Aurora from './Aurora';

<Aurora
  colorStops={['#5227FF', '#7cff67', '#5227FF']}
  amplitude={1}
  blend={0.5}
  speed={1}
  lightMode={false}
/>`,

  code: `// Aurora component code here`,
},



{
  slug: 'animated-list',
  name: 'AnimatedList',
  category: 'Lists',
  tagline: 'Interactive animated scrolling list',
  description:
    'A responsive animated list with scroll-aware gradients, hover selection, keyboard navigation, smooth auto-scrolling, and configurable item styling.',
  preview: AnimatedList,
    sourcePath: 'AnimatedList.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install motion',
  dependencies: ['motion'],

  props: [
    {
      name: 'items',
      type: 'string[]',
      default: 'Item 1 ... Item 15',
      description: 'List items displayed inside the animated scroll container.',
    },
    {
      name: 'onItemSelect',
      type: '(item: string, index: number) => void',
      default: 'undefined',
      description: 'Callback fired when an item is selected or activated with Enter.',
    },
    {
      name: 'showGradients',
      type: 'boolean',
      default: 'true',
      description: 'Shows fading gradients at the top and bottom of the scroll area.',
    },
    {
      name: 'enableArrowNavigation',
      type: 'boolean',
      default: 'true',
      description: 'Enables Arrow Up, Arrow Down, and Tab keyboard navigation.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to the outer list container.',
    },
    {
      name: 'itemClassName',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to each list item.',
    },
    {
      name: 'displayScrollbar',
      type: 'boolean',
      default: 'true',
      description: 'Controls whether the list scrollbar is displayed.',
    },
    {
      name: 'initialSelectedIndex',
      type: 'number',
      default: '-1',
      description: 'Index of the item selected when the list initially renders.',
    },
  ],

  usage: `
<AnimatedList
  items={[
    'React',
    'TypeScript',
    'JavaScript',
    'Motion',
    'GSAP',
    'WebGL',
    'Appwrite',
    'Tailwind CSS',
  ]}
  showGradients
  enableArrowNavigation
  displayScrollbar
  initialSelectedIndex={0}
  onItemSelect={(item, index) => {
    console.log('Selected:', item, index)
  }}
/>
`,

  code: `
import AnimatedList from './AnimatedList'

const items = [
  'React',
  'TypeScript',
  'JavaScript',
  'Motion',
  'GSAP',
  'WebGL',
  'Appwrite',
  'Tailwind CSS',
]

export default function Example() {
  return (
    <div className="w-full">
      <AnimatedList
        items={items}
        showGradients
        enableArrowNavigation
        displayScrollbar
        initialSelectedIndex={0}
        onItemSelect={(item, index) => {
          console.log('Selected:', item, index)
        }}
      />
    </div>
  )
}
`,
},
{
  slug: 'color-bends',
  name: 'ColorBends',
  category: 'Backgrounds',
  tagline: 'Interactive WebGL color distortion background',
  description:
    'A GPU-accelerated WebGL background with animated color bands, fluid warping, mouse interaction, parallax movement, procedural noise, rotation, and highly configurable visual distortion.',

  preview: ColorBends,
    sourcePath: 'ColorBends.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install three',
  dependencies: ['three'],

  props: [
    {
      name: 'className',
      type: 'string',
      default: 'undefined',
      description:
        'Additional CSS classes applied to the ColorBends container.',
    },
    {
      name: 'style',
      type: 'React.CSSProperties',
      default: 'undefined',
      description:
        'Inline styles applied directly to the ColorBends container.',
    },
    {
      name: 'rotation',
      type: 'number',
      default: '90',
      description:
        'Sets the initial rotation angle of the color pattern in degrees.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.2',
      description:
        'Controls the animation speed of the procedural color distortion.',
    },
    {
      name: 'colors',
      type: 'string[]',
      default: '[]',
      description:
        'Array of hexadecimal colors used to generate the animated color bands. Supports up to 8 colors.',
    },
    {
      name: 'transparent',
      type: 'boolean',
      default: 'true',
      description:
        'Controls whether the background and color pattern use transparency.',
    },
    {
      name: 'autoRotate',
      type: 'number',
      default: '0',
      description:
        'Controls continuous automatic rotation speed in degrees per second.',
    },
    {
      name: 'scale',
      type: 'number',
      default: '1',
      description:
        'Controls the scale of the procedural distortion pattern.',
    },
    {
      name: 'frequency',
      type: 'number',
      default: '1',
      description:
        'Controls the frequency of the procedural wave and distortion pattern.',
    },
    {
      name: 'warpStrength',
      type: 'number',
      default: '1',
      description:
        'Controls the strength of the procedural warping applied to the color bands.',
    },
    {
      name: 'mouseInfluence',
      type: 'number',
      default: '1',
      description:
        'Controls how strongly pointer movement influences the distortion.',
    },
    {
      name: 'parallax',
      type: 'number',
      default: '0.5',
      description:
        'Controls the amount of pointer-based parallax movement applied to the pattern.',
    },
    {
      name: 'noise',
      type: 'number',
      default: '0.15',
      description:
        'Controls the amount of procedural grain and noise added to the rendered colors.',
    },
    {
      name: 'iterations',
      type: 'number',
      default: '1',
      description:
        'Controls the number of procedural distortion iterations used to shape the pattern.',
    },
    {
      name: 'intensity',
      type: 'number',
      default: '1.5',
      description:
        'Controls the overall brightness and intensity of the generated colors.',
    },
    {
      name: 'bandWidth',
      type: 'number',
      default: '6',
      description:
        'Controls the width and sharpness of the generated color bands.',
    },
  ],

  usage: `
<ColorBends
  colors={['#5cc9ff', '#8a5cff', '#00ffd1']}
  rotation={90}
  speed={0.2}
  scale={1}
  frequency={1}
  warpStrength={1}
  mouseInfluence={1}
  noise={0.15}
  parallax={0.5}
  iterations={1}
  intensity={1.5}
  bandWidth={6}
  transparent
  autoRotate={0}
/>
`,

  code: `
import ColorBends from './ColorBends'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <ColorBends
        colors={['#ff5c7a', '#8a5cff', '#00ffd1']}
        rotation={90}
        speed={0.2}
        scale={1}
        frequency={1}
        warpStrength={1}
        mouseInfluence={1}
        noise={0.15}
        parallax={0.5}
        iterations={1}
        intensity={1.5}
        bandWidth={6}
        transparent
        autoRotate={0}
      />
    </div>
  )
}
`,
},

{
  slug: 'click-spark',
  name: 'ClickSpark',
  category: 'Effects',
  tagline: 'Interactive click spark animation',
  description:
    'A lightweight canvas-based click effect that creates animated sparks around pointer interactions with configurable color, size, radius, count, duration, easing, and scale.',

  preview: ClickSpark,
    sourcePath: 'ClickSpark.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: '',
  dependencies: [],

  props: [
    {
      name: 'sparkColor',
      type: 'string',
      default: "'#fff'",
      description:
        'Controls the color of the sparks rendered around each click.',
    },
    {
      name: 'sparkSize',
      type: 'number',
      default: '10',
      description:
        'Controls the initial length of each spark line.',
    },
    {
      name: 'sparkRadius',
      type: 'number',
      default: '15',
      description:
        'Controls how far the sparks travel outward from the click position.',
    },
    {
      name: 'sparkCount',
      type: 'number',
      default: '8',
      description:
        'Controls the number of sparks emitted from each click.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '400',
      description:
        'Controls the animation duration in milliseconds.',
    },
    {
      name: 'easing',
      type: "'linear' | 'ease-in' | 'ease-out' | 'ease-in-out'",
      default: "'ease-out'",
      description:
        'Controls the easing curve used to animate the sparks.',
    },
    {
      name: 'extraScale',
      type: 'number',
      default: '1',
      description:
        'Applies additional scaling to the distance traveled by each spark.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      default: 'undefined',
      description:
        'Content rendered inside the clickable container and enhanced with the spark effect.',
    },
  ],

  usage: `
<ClickSpark
  sparkColor="#ffffff"
  sparkSize={10}
  sparkRadius={15}
  sparkCount={8}
  duration={400}
>
  <button>
    Click me
  </button>
</ClickSpark>
`,

  code: `
import ClickSpark from './ClickSpark'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '300px',
        position: 'relative',
      }}
    >
      <ClickSpark
        sparkColor="#ffffff"
        sparkSize={10}
        sparkRadius={15}
        sparkCount={8}
        duration={400}
        easing="ease-out"
        extraScale={1}
      >
        <button
          style={{
            padding: '12px 24px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: '#111',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          Click me
        </button>
      </ClickSpark>
    </div>
  )
}
`,
},
{
  slug: 'circular-text',
  name: 'CircularText',
  category: 'Text',
  tagline: 'Interactive rotating circular text',
  description:
    'An animated circular text component with continuous rotation, hover-based speed controls, smooth spring scaling, and multiple interactive hover behaviors.',

  preview: CircularText,
    sourcePath: 'CircularText.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install motion',
  dependencies: ['motion'],

  props: [
    {
      name: 'text',
      type: 'string',
      default: "'DEV*BITS*COMPONENTS*'",
      description:
        'Text displayed around the circular path.',
    },
    {
      name: 'spinDuration',
      type: 'number',
      default: '20',
      description:
        'Controls the duration in seconds for one complete rotation.',
    },
    {
      name: 'onHover',
      type: "'slowDown' | 'speedUp' | 'pause' | 'goBonkers'",
      default: "'speedUp'",
      description:
        'Defines how the circular text responds when the pointer hovers over it.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'Additional CSS classes applied to the circular text container.',
    },
  ],

  usage: `
<CircularText
  text="REACT*BITS*COMPONENTS*"
  onHover="speedUp"
  spinDuration={20}
  className="custom-class"
/>
`,

  code: `
import CircularText from './CircularText'

export default function Example() {
  return (
    <CircularText
      text="REACT*BITS*COMPONENTS*"
      onHover="speedUp"
      spinDuration={20}
      className="custom-class"
    />
  )
}
`,
},
{
  slug: 'circular-gallery',
  name: 'CircularGallery',
  category: 'Cards',
  tagline: '3D curved image gallery with smooth scrolling',
  description:
    'A WebGL-powered circular image gallery with smooth momentum scrolling, curved layouts, animated image distortion, custom typography, mouse and touch interaction, keyboard navigation, and configurable image styling.',

  preview: CircularGallery,
    sourcePath: 'CircularGallery.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',
  dependencies: ['ogl'],

  props: [
    {
      name: 'items',
      type: '{ image: string; text: string }[]',
      default: 'Default gallery images',
      description:
        'Array of images and labels displayed throughout the circular gallery.',
    },
    {
      name: 'bend',
      type: 'number',
      default: '3',
      description:
        'Controls the curvature of the gallery. Higher values create a stronger curved effect.',
    },
    {
      name: 'textColor',
      type: 'string',
      default: "'#ffffff'",
      description:
        'Controls the color of the text labels displayed below each image.',
    },
    {
      name: 'borderRadius',
      type: 'number',
      default: '0.05',
      description:
        'Controls the corner radius applied to each gallery image.',
    },
    {
      name: 'font',
      type: 'string',
      default: "'bold 30px Figtree'",
      description:
        'Canvas font declaration used to render the gallery labels.',
    },
    {
      name: 'fontUrl',
      type: 'string',
      default: 'undefined',
      description:
        'Optional stylesheet or font-file URL used to dynamically load a custom font for the gallery labels.',
    },
    {
      name: 'scrollSpeed',
      type: 'number',
      default: '2',
      description:
        'Controls the speed and sensitivity of mouse wheel, touch, and keyboard scrolling.',
    },
    {
      name: 'scrollEase',
      type: 'number',
      default: '0.05',
      description:
        'Controls the interpolation strength used for smooth scrolling. Lower values produce slower, smoother movement.',
    },
  ],

  usage: `
<CircularGallery
  bend={1}
  textColor="#ffffff"
  borderRadius={0.05}
  scrollEase={0.05}
  scrollSpeed={2}
/>
`,

  code: `
import CircularGallery from './CircularGallery'

const items = [
  {
    image: 'https://picsum.photos/seed/1/800/600',
    text: 'Bridge',
  },
  {
    image: 'https://picsum.photos/seed/2/800/600',
    text: 'Desk Setup',
  },
  {
    image: 'https://picsum.photos/seed/3/800/600',
    text: 'Waterfall',
  },
  {
    image: 'https://picsum.photos/seed/4/800/600',
    text: 'Strawberries',
  },
  {
    image: 'https://picsum.photos/seed/5/800/600',
    text: 'Deep Diving',
  },
  {
    image: 'https://picsum.photos/seed/6/800/600',
    text: 'Train Track',
  },
]

export default function Example() {
  return (
    <div
      style={{
        height: '600px',
        position: 'relative',
      }}
    >
      <CircularGallery
        items={items}
        bend={1}
        textColor="#ffffff"
        borderRadius={0.05}
        scrollEase={0.05}
        scrollSpeed={2}
      />
    </div>
  )
}
`,
},
{
  slug: 'cubes',
  name: 'Cubes',
  category: 'Effects',
  tagline: 'Interactive 3D cube grid',
  description:
    'An interactive 3D cube grid with pointer-based tilting, automatic idle animation, touch support, click ripples, customizable cube faces, borders, shadows, spacing, and animation settings.',
  preview: Cubes,
    sourcePath: 'Cubes.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install gsap',
  dependencies: ['gsap'],

  props: [
    {
      name: 'gridSize',
      type: 'number',
      default: '10',
      description:
        'Controls the number of rows and columns in the cube grid.',
    },
    {
      name: 'cubeSize',
      type: 'number',
      default: 'undefined',
      description:
        'Sets a fixed cube size in pixels. When omitted, cubes automatically fill the available container.',
    },
    {
      name: 'maxAngle',
      type: 'number',
      default: '45',
      description:
        'Controls the maximum rotation angle applied to cubes near the pointer.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '3',
      description:
        'Controls how many surrounding cubes are affected by pointer movement.',
    },
    {
      name: 'easing',
      type: 'gsap.EaseString',
      default: "'power3.out'",
      description:
        'GSAP easing function used for the cube tilt animation.',
    },
    {
      name: 'duration',
      type: 'Duration',
      default: "{ enter: 0.3, leave: 0.6 }",
      description:
        'Controls the animation duration when cubes enter and leave the pointer interaction radius.',
    },
    {
      name: 'cellGap',
      type: 'number | Gap',
      default: 'undefined',
      description:
        'Controls the spacing between cubes. Use a number for equal spacing or an object with separate row and column gaps.',
    },
    {
      name: 'borderStyle',
      type: 'string',
      default: "'1px solid #fff'",
      description:
        'Controls the border style applied to each cube face.',
    },
    {
      name: 'faceColor',
      type: 'string',
      default: "'#120F17'",
      description:
        'Controls the default background color of the cube faces.',
    },
    {
      name: 'shadow',
      type: 'boolean | string',
      default: 'false',
      description:
        'Controls the cube face shadow. Set true for the default shadow or provide a custom CSS box-shadow value.',
    },
    {
      name: 'autoAnimate',
      type: 'boolean',
      default: 'true',
      description:
        'Enables automatic cube movement when the user is inactive.',
    },
    {
      name: 'rippleOnClick',
      type: 'boolean',
      default: 'true',
      description:
        'Enables the animated ripple effect when the cube grid is clicked.',
    },
    {
      name: 'rippleColor',
      type: 'string',
      default: "'#fff'",
      description:
        'Controls the temporary color used by the click ripple animation.',
    },
    {
      name: 'rippleSpeed',
      type: 'number',
      default: '2',
      description:
        'Controls the speed of the click ripple animation.',
    },
  ],

  usage: `
<Cubes
  gridSize={8}
  maxAngle={45}
  radius={3}
  borderStyle="2px dashed #1aa8dc"
  faceColor="#1a1a2e"
  rippleColor="#ff6b6b"
  rippleSpeed={1.5}
  autoAnimate
  rippleOnClick
/>
`,

  code: `
import Cubes from './Cubes'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <Cubes
        gridSize={8}
        maxAngle={45}
        radius={3}
        borderStyle="2px dashed #B497CF"
        faceColor="#1a1a2e"
        rippleColor="#ff6b6b"
        rippleSpeed={1.5}
        autoAnimate
        rippleOnClick
      />
    </div>
  )
}
`,
},
{
  slug: 'curved-input',
  name: 'Curved Input',
  category: 'Input',
  tagline: 'Interactive input with a curved interface',
  description:
    'A customizable curved input field rendered with SVG geometry, featuring responsive arc-based text, animated caret positioning, optional icons and submit buttons, dark and light themes, shadows, and controlled or uncontrolled input support.',

  preview: CurvedInput,
    sourcePath: 'CurvedInput.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: '',
  dependencies: [],

  props: [
    {
      name: 'value',
      type: 'string',
      default: 'undefined',
      description:
        'Controls the input value when using the component as a controlled input.',
    },
    {
      name: 'defaultValue',
      type: 'string',
      default: "''",
      description:
        'Sets the initial value for the uncontrolled input.',
    },
    {
      name: 'onChange',
      type: '(value: string) => void',
      default: 'undefined',
      description:
        'Called whenever the input value changes.',
    },
    {
      name: 'onSubmit',
      type: '(value: string) => void',
      default: 'undefined',
      description:
        'Called when the form is submitted or the curved action button is activated.',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "'Enter your email'",
      description:
        'Placeholder text displayed when the input has no value.',
    },
    {
      name: 'buttonText',
      type: 'string',
      default: "'Get Started'",
      description:
        'Text displayed inside the curved submit button.',
    },
    {
      name: 'type',
      type: 'string',
      default: "'email'",
      description:
        'Sets the underlying input type.',
    },
    {
      name: 'name',
      type: 'string',
      default: 'undefined',
      description:
        'Sets the name attribute of the underlying input.',
    },
    {
      name: 'ariaLabel',
      type: 'string',
      default: 'undefined',
      description:
        'Provides an accessible label for the input.',
    },
    {
      name: 'theme',
      type: "'dark' | 'light'",
      default: "'dark'",
      description:
        'Selects the predefined dark or light color palette.',
    },
    {
      name: 'width',
      type: 'number | string',
      default: '450',
      description:
        'Controls the width of the input container.',
    },
    {
      name: 'bend',
      type: 'number',
      default: '28',
      description:
        'Controls the curvature of the input. Positive values arch upward and negative values curve downward.',
    },
    {
      name: 'height',
      type: 'number',
      default: '64',
      description:
        'Controls the height of the curved input.',
    },
    {
      name: 'cornerRadius',
      type: 'number',
      default: '18',
      description:
        'Controls the corner radius of the curved input and button shapes.',
    },
    {
      name: 'borderWidth',
      type: 'number',
      default: '1.5',
      description:
        'Controls the width of the input border.',
    },
    {
      name: 'fontSize',
      type: 'number',
      default: '16',
      description:
        'Controls the font size of the input, placeholder, caret, and button text.',
    },
    {
      name: 'backgroundColor',
      type: 'string',
      default: 'Theme default',
      description:
        'Overrides the background color of the input.',
    },
    {
      name: 'textColor',
      type: 'string',
      default: 'Theme default',
      description:
        'Overrides the input text color.',
    },
    {
      name: 'placeholderColor',
      type: 'string',
      default: 'Theme default',
      description:
        'Overrides the placeholder text color.',
    },
    {
      name: 'borderColor',
      type: 'string',
      default: 'Theme default',
      description:
        'Overrides the input border color.',
    },
    {
      name: 'buttonColor',
      type: 'string',
      default: 'Theme default',
      description:
        'Controls the background color of the submit button and default icon.',
    },
    {
      name: 'buttonTextColor',
      type: 'string',
      default: 'Theme default',
      description:
        'Controls the color of the submit button text.',
    },
    {
      name: 'iconColor',
      type: 'string',
      default: 'undefined',
      description:
        'Overrides the color used by the default icon chip.',
    },
    {
      name: 'shadowSize',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description:
        'Controls the size and intensity of the input drop shadow.',
    },
    {
      name: 'shadowColor',
      type: 'string',
      default: 'Theme default',
      description:
        'Overrides the color used for the input shadow.',
    },
    {
      name: 'showButton',
      type: 'boolean',
      default: 'true',
      description:
        'Controls whether the curved submit button is displayed.',
    },
    {
      name: 'showIcon',
      type: 'boolean',
      default: 'true',
      description:
        'Controls whether the icon chip is displayed.',
    },
    {
      name: 'icon',
      type: 'ReactNode',
      default: 'undefined',
      description:
        'Replaces the default icon with a custom React node.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'Additional CSS classes applied to the form container.',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      default: 'undefined',
      description:
        'Custom inline styles applied to the form container.',
    },
  ],

  usage: `
<CurvedInput
  placeholder="david@reactbits.dev"
  buttonText="Get Started"
  theme="dark"
  bend={28}
  height={64}
  width={450}
  onSubmit={value => console.log(value)}
/>
`,

  code: `
import CurvedInput from './CurvedInput'

export default function Example() {
  return (
    <CurvedInput
      placeholder="david@reactbits.dev"
      buttonText="Get Started"
      theme="dark"
      bend={28}
      height={64}
      width={450}
      onSubmit={value => console.log(value)}
    />
  )
}
`,
},
{
  slug: 'cursor-grid',
  name: 'Cursor Grid',
  category: 'Effects',
  tagline: 'Interactive cursor-reactive grid',
  description:
    'A canvas-based interactive grid that illuminates cells around the cursor with configurable falloff, fading trails, rounded cells, optional fills, and expanding click pulses.',

  preview: CursorGrid,
    sourcePath: 'CursorGrid.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: '',
  dependencies: [],

  props: [
    {
      name: 'cellSize',
      type: 'number',
      default: '70',
      description:
        'Controls the size of each grid cell in pixels.',
    },
    {
      name: 'color',
      type: 'string',
      default: "'#46aeef'",
      description:
        'Controls the color used for the grid glow and illuminated cells.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '140',
      description:
        'Controls the radius around the cursor where cells become illuminated.',
    },
    {
      name: 'falloff',
      type: "'linear' | 'smooth' | 'sharp'",
      default: "'smooth'",
      description:
        'Controls how illumination intensity decreases with distance from the cursor.',
    },
    {
      name: 'holdTime',
      type: 'number',
      default: '400',
      description:
        'Controls how long an illuminated cell remains at its current intensity before fading.',
    },
    {
      name: 'fadeDuration',
      type: 'number',
      default: '800',
      description:
        'Controls the duration of the cell fade-out animation.',
    },
    {
      name: 'lineWidth',
      type: 'number',
      default: '1.2',
      description:
        'Controls the width of the illuminated cell borders.',
    },
    {
      name: 'maxOpacity',
      type: 'number',
      default: '1',
      description:
        'Sets the maximum opacity reached by illuminated cells.',
    },
    {
      name: 'fillOpacity',
      type: 'number',
      default: '0',
      description:
        'Controls the opacity of the illuminated cell fills.',
    },
    {
      name: 'gridOpacity',
      type: 'number',
      default: '0',
      description:
        'Controls the opacity of the static grid visible when the cursor is inactive.',
    },
    {
      name: 'cellRadius',
      type: 'number',
      default: '0',
      description:
        'Controls the corner radius of individual grid cells.',
    },
    {
      name: 'clickPulse',
      type: 'boolean',
      default: 'true',
      description:
        'Enables expanding ripple pulses from pointer clicks.',
    },
    {
      name: 'pulseSpeed',
      type: 'number',
      default: '600',
      description:
        'Controls the expansion speed of click pulses in pixels per second.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'Additional CSS classes applied to the grid container.',
    },
  ],

  usage: `
<CursorGrid
  cellSize={70}
  color="#46b1ef"
  radius={140}
  falloff="smooth"
  holdTime={400}
  fadeDuration={800}
  lineWidth={1.2}
  maxOpacity={1}
  fillOpacity={0}
  gridOpacity={0}
  cellRadius={0}
  clickPulse
  pulseSpeed={600}
/>
`,

  code: `
import CursorGrid from './CursorGrid'

export default function Example() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        position: 'relative',
      }}
    >
      <CursorGrid
        cellSize={70}
        color="#46bfef"
        radius={140}
        falloff="smooth"
        holdTime={400}
        fadeDuration={800}
        lineWidth={1.2}
        maxOpacity={1}
        fillOpacity={0}
        gridOpacity={0}
        cellRadius={0}
        clickPulse
        pulseSpeed={600}
      />
    </div>
  )
}
`,
},
{
  slug: 'chroma-grid',
  name: 'ChromaGrid',
  category: 'Cards',
  tagline: 'Interactive spotlight card grid',
  description:
    'A responsive interactive card grid with animated cursor tracking, chromatic spotlight effects, grayscale masking, customizable gradients, card borders, and configurable pointer transitions.',

  preview: ChromaGrid,
    sourcePath: 'ChromaGrid.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install gsap',
  dependencies: ['gsap'],

  props: [
    {
      name: 'items',
      type: 'ChromaItem[]',
      default: 'Demo profile cards',
      description:
        'Array of cards displayed in the grid. Each item can define an image, title, subtitle, handle, location, border color, gradient, and URL.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description:
        'Additional CSS classes applied to the outer ChromaGrid container.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '300',
      description:
        'Controls the size of the circular spotlight area following the pointer.',
    },
    {
      name: 'damping',
      type: 'number',
      default: '0.45',
      description:
        'Controls how smoothly the spotlight follows the pointer.',
    },
    {
      name: 'fadeOut',
      type: 'number',
      default: '0.6',
      description:
        'Controls the duration of the spotlight fade-out animation when the pointer leaves the grid.',
    },
    {
      name: 'ease',
      type: 'string',
      default: "'power3.out'",
      description:
        'GSAP easing function used for the spotlight movement animation.',
    },
  ],

  usage: `
<ChromaGrid
  items={[
    {
      image: 'https://i.pravatar.cc/300?img=1',
      title: 'Sarah Johnson',
      subtitle: 'Frontend Developer',
      handle: '@sarahjohnson',
      borderColor: '#3B82F6',
      gradient: 'linear-gradient(145deg, #3B82F6, #000)',
      url: 'https://github.com/sarahjohnson',
    },
    {
      image: 'https://i.pravatar.cc/300?img=2',
      title: 'Mike Chen',
      subtitle: 'Backend Engineer',
      handle: '@mikechen',
      borderColor: '#10B981',
      gradient: 'linear-gradient(180deg, #10B981, #000)',
      url: 'https://linkedin.com/in/mikechen',
    },
  ]}
  radius={300}
  damping={0.45}
  fadeOut={0.6}
  ease="power3.out"
/>
`,

  code: `
import ChromaGrid from './ChromaGrid'

const items = [
  {
    image: 'https://i.pravatar.cc/300?img=1',
    title: 'Sarah Johnson',
    subtitle: 'Frontend Developer',
    handle: '@sarahjohnson',
    borderColor: '#3B82F6',
    gradient: 'linear-gradient(145deg, #3B82F6, #000)',
    url: 'https://github.com/sarahjohnson',
  },
  {
    image: 'https://i.pravatar.cc/300?img=2',
    title: 'Mike Chen',
    subtitle: 'Backend Engineer',
    handle: '@mikechen',
    borderColor: '#10B981',
    gradient: 'linear-gradient(180deg, #10B981, #000)',
    url: 'https://linkedin.com/in/mikechen',
  },
]

export default function Example() {
  return (
    <div
      style={{
        height: '600px',
        position: 'relative',
      }}
    >
      <ChromaGrid
        items={items}
        radius={300}
        damping={0.45}
        fadeOut={0.6}
        ease="power3.out"
      />
    </div>
  )
}
`,
},
{
  slug: 'carousel',
  name: 'Carousel',
  category: 'Cards',
  tagline: 'Smooth draggable animated carousel',
  description:
    'A responsive animated carousel with drag gestures, spring transitions, autoplay, infinite looping, hover pausing, 3D card rotation, pagination controls, and round display mode.',
  preview: Carousel,
    sourcePath: 'Carousel.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install motion react-icons',
  dependencies: ['motion', 'react-icons'],

  props: [
    {
      name: 'items',
      type: 'CarouselItem[]',
      default: 'Default carousel items',
      description:
        'Array of carousel items containing a title, description, id, and icon.',
    },
    {
      name: 'baseWidth',
      type: 'number',
      default: '300',
      description:
        'Controls the base width of the carousel container and its cards.',
    },
    {
      name: 'autoplay',
      type: 'boolean',
      default: 'false',
      description:
        'Automatically advances the carousel to the next item.',
    },
    {
      name: 'autoplayDelay',
      type: 'number',
      default: '3000',
      description:
        'Delay in milliseconds between automatic carousel transitions.',
    },
    {
      name: 'pauseOnHover',
      type: 'boolean',
      default: 'false',
      description:
        'Pauses autoplay while the user is hovering over the carousel.',
    },
    {
      name: 'loop',
      type: 'boolean',
      default: 'false',
      description:
        'Enables infinite looping by seamlessly cycling from the last item back to the first.',
    },
    {
      name: 'round',
      type: 'boolean',
      default: 'false',
      description:
        'Displays the carousel as a circular carousel with rounded cards.',
    },
  ],

  usage: `
<Carousel
  baseWidth={300}
  autoplay
  autoplayDelay={3000}
  pauseOnHover
  loop
  round={false}
/>
`,

  code: `
import Carousel from './Carousel'

export default function Example() {
  return (
    <div
      style={{
        height: '600px',
        position: 'relative',
      }}
    >
      <Carousel
        baseWidth={300}
        autoplay
        autoplayDelay={3000}
        pauseOnHover
        loop
        round={false}
      />
    </div>
  )
}
`,
},
  {
  slug: 'glow-cursor',
  name: 'GlowCursor',
  category: 'Effects',
  tagline: 'Interactive glowing cursor trail',
  description:
    'A GPU-powered cursor trail with glowing gradients, configurable motion, pulse, fade, noise, blending, and customizable colors.',

  preview: GlowCursor,
    sourcePath: 'GlowCursor.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',

  dependencies: ['ogl'],

  props: [
    {
      name: 'color',
      type: 'string',
      default: "'#67E8F9'",
      description: 'Primary color of the cursor trail.',
    },
    {
      name: 'secondaryColor',
      type: 'string',
      default: "'#A78BFA'",
      description: 'Secondary color used along the trail.',
    },
    {
      name: 'trailLength',
      type: 'number',
      default: '40',
      description: 'Number of points used to create the cursor trail.',
    },
    {
      name: 'trailWidth',
      type: 'number',
      default: '8',
      description: 'Width of the glowing trail.',
    },
    {
      name: 'trailTaper',
      type: 'number',
      default: '0.8',
      description: 'Controls how much the trail narrows toward its end.',
    },
    {
      name: 'followSpeed',
      type: 'number',
      default: '0.16',
      description: 'Controls how quickly the glow follows the pointer.',
    },
    {
      name: 'glowIntensity',
      type: 'number',
      default: '1.9',
      description: 'Controls the intensity of the glow.',
    },
    {
      name: 'glowSpread',
      type: 'number',
      default: '1.2',
      description: 'Controls how far the glow spreads around the trail.',
    },
    {
      name: 'hotspot',
      type: 'number',
      default: '0.65',
      description: 'Controls the brightness of the cursor hotspot.',
    },
    {
      name: 'brightness',
      type: 'number',
      default: '1.25',
      description: 'Controls overall trail brightness.',
    },
    {
      name: 'opacity',
      type: 'number',
      default: '1',
      description: 'Controls the overall opacity.',
    },
    {
      name: 'pulseSpeed',
      type: 'number',
      default: '1.1',
      description: 'Controls the animated pulse speed.',
    },
    {
      name: 'noiseStrength',
      type: 'number',
      default: '0.035',
      description: 'Controls the amount of animated film grain.',
    },
    {
      name: 'idleFade',
      type: 'boolean',
      default: 'true',
      description: 'Fades the cursor trail when the pointer becomes idle.',
    },
    {
      name: 'idleTimeout',
      type: 'number',
      default: '700',
      description: 'Time in milliseconds before the idle fade begins.',
    },
    {
      name: 'fadeDuration',
      type: 'number',
      default: '900',
      description: 'Controls how quickly the trail fades.',
    },
    {
      name: 'blendMode',
      type: "'normal' | 'screen' | 'plus-lighter'",
      default: "'screen'",
      description: 'Controls how the glow blends with the background.',
    },
    {
      name: 'maxDevicePixelRatio',
      type: 'number',
      default: '1.5',
      description: 'Maximum device pixel ratio used by WebGL.',
    },
    {
      name: 'enabled',
      type: 'boolean',
      default: 'true',
      description: 'Enables or disables the glow cursor.',
    },
  ],

  usage: `
<GlowCursor
  color="#67E8F9"
  secondaryColor="#A78BFA"
  trailLength={40}
  trailWidth={8}
  glowIntensity={1.9}
  glowSpread={1.2}
/>
`,

  code: `
import GlowCursor from './GlowCursor'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <GlowCursor
        color="#67E8F9"
        secondaryColor="#A78BFA"
        trailLength={40}
        trailWidth={8}
        glowIntensity={1.9}
        glowSpread={1.2}
      />
    </div>
  )
}
`,
},
  {
  slug: 'ghost-fibers',
  name: 'GhostFibers',
  category: 'Backgrounds',
  tagline: 'Procedural WebGL fiber atmosphere',
  description:
    'A procedural WebGL background with layered fibers, glowing lines, atmospheric depth, rotation, grain, and light mode support.',
  preview: GhostFibers,
    sourcePath: 'GhostFibers.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',

  dependencies: ['ogl'],

  props: [
    {
      name: 'lineColor',
      type: 'string',
      default: "'#140E35'",
      description: 'Color of the primary fibers.',
    },
    {
      name: 'glowColor',
      type: 'string',
      default: "'#3437A0'",
      description: 'Color used for the atmospheric glow.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.2',
      description: 'Controls the animation speed.',
    },
    {
      name: 'scale',
      type: 'number',
      default: '2',
      description: 'Controls the scale of the fiber pattern.',
    },
    {
      name: 'rotation',
      type: 'number',
      default: '0',
      description: 'Initial rotation of the fiber field.',
    },
    {
      name: 'rotationSpeed',
      type: 'number',
      default: '0.25',
      description: 'Controls continuous rotation.',
    },
    {
      name: 'layers',
      type: 'number',
      default: '4',
      description: 'Number of layered fiber fields.',
    },
    {
      name: 'waveAmplitude',
      type: 'number',
      default: '0.015',
      description: 'Controls wave distortion.',
    },
    {
      name: 'waveFrequency',
      type: 'number',
      default: '3',
      description: 'Controls wave frequency.',
    },
    {
      name: 'twist',
      type: 'number',
      default: '0.1',
      description: 'Controls the twisting effect.',
    },
    {
      name: 'lineFrequency',
      type: 'number',
      default: '5',
      description: 'Controls fiber line frequency.',
    },
    {
      name: 'lineSharpness',
      type: 'number',
      default: '16',
      description: 'Controls the sharpness of the fibers.',
    },
    {
      name: 'glowIntensity',
      type: 'number',
      default: '1.6',
      description: 'Controls the glow intensity.',
    },
    {
      name: 'brightness',
      type: 'number',
      default: '2',
      description: 'Controls overall brightness.',
    },
    {
      name: 'blueBoost',
      type: 'number',
      default: '1.25',
      description: 'Boosts the blue channel.',
    },
    {
      name: 'vignette',
      type: 'number',
      default: '0.8',
      description: 'Controls edge darkening.',
    },
    {
      name: 'grain',
      type: 'number',
      default: '0.05',
      description: 'Controls procedural grain.',
    },
    {
      name: 'lightMode',
      type: 'boolean',
      default: 'false',
      description: 'Switches between dark and light rendering.',
    },
    {
      name: 'dpr',
      type: 'number',
      default: '1',
      description: 'Controls WebGL pixel density.',
    },
    {
      name: 'fps',
      type: 'number',
      default: '60',
      description: 'Maximum animation frame rate.',
    },
    {
      name: 'paused',
      type: 'boolean',
      default: 'false',
      description: 'Pauses the animation.',
    },
  ],
},
{
  slug: 'morph-slider',
  name: 'MorphSlider',
  category: '3D',
  tagline: 'WebGL image morphing carousel',
  description:
    'An interactive image slider powered by WebGL with fluid morph transitions, drag gestures, autoplay, captions, indicators, keyboard navigation, and multiple transition modes.',

  preview: MorphSlider,
    sourcePath: 'MorphTransition.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl gsap',

  dependencies: ['ogl', 'gsap'],

  props: [
    {
      name: 'items',
      type: 'MorphItem[]',
      default: 'default images',
      description: 'Images and optional captions displayed by the slider.',
    },
    {
      name: 'startIndex',
      type: 'number',
      default: '0',
      description: 'Initial slide index.',
    },
    {
      name: 'transition',
      type: "'melt' | 'ripple' | 'shear' | 'swirl'",
      default: "'melt'",
      description: 'WebGL transition used between images.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '1.1',
      description: 'Transition duration in seconds.',
    },
    {
      name: 'ease',
      type: 'string',
      default: "'power2.inOut'",
      description: 'GSAP easing function used for transitions.',
    },
    {
      name: 'intensity',
      type: 'number',
      default: '0.55',
      description: 'Controls the strength of the morph distortion.',
    },
    {
      name: 'scale',
      type: 'number',
      default: '2.4',
      description: 'Controls the scale of the distortion pattern.',
    },
    {
      name: 'aberration',
      type: 'number',
      default: '0.35',
      description: 'Controls RGB chromatic aberration during transitions.',
    },
    {
      name: 'drift',
      type: 'number',
      default: '0.4',
      description: 'Controls subtle image movement during transitions.',
    },
    {
      name: 'autoplay',
      type: 'boolean',
      default: 'false',
      description: 'Automatically advances through the slides.',
    },
    {
      name: 'autoplayDelay',
      type: 'number',
      default: '4',
      description: 'Delay between autoplay transitions in seconds.',
    },
    {
      name: 'loop',
      type: 'boolean',
      default: 'true',
      description: 'Allows the slider to wrap around continuously.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '16',
      description: 'Border radius of the slider.',
    },
    {
      name: 'overlayColor',
      type: 'string',
      default: "'#000000'",
      description: 'Color of the subtle overlay applied to the images.',
    },
    {
      name: 'showCaptions',
      type: 'boolean',
      default: 'true',
      description: 'Displays image captions.',
    },
    {
      name: 'showControls',
      type: 'boolean',
      default: 'true',
      description: 'Displays previous and next controls.',
    },
    {
      name: 'showIndicators',
      type: 'boolean',
      default: 'true',
      description: 'Displays slide indicators.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to the slider.',
    },
  ],

  usage: `
<MorphSlider
  transition="melt"
  duration={1.1}
  intensity={0.55}
  scale={2.4}
  aberration={0.35}
  drift={0.4}
  autoplay
  autoplayDelay={4}
  loop
/>
`,

  code: `
import MorphSlider from './MorphSlider'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <MorphSlider
        transition="melt"
        duration={1.1}
        intensity={0.55}
        scale={2.4}
        aberration={0.35}
        drift={0.4}
        autoplay
        autoplayDelay={4}
        loop
        showCaptions
        showControls
        showIndicators
      />
    </div>
  )
}
`,
},
{
  slug: 'molten-metal',
  name: 'MoltenMetal',
  category: 'Backgrounds',
  tagline: 'Interactive molten WebGL surface',
  description:
    'A GPU-powered molten metal effect with animated distortion, glowing cores, multiple color modes, grain, mouse interaction, and light-mode rendering.',

  preview: MoltenMetal,
    sourcePath: 'MoltenMetal.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',

  dependencies: ['ogl'],

  props: [
    {
      name: 'color1',
      type: 'string',
      default: "'#5227FF'",
      description: 'Primary gradient color.',
    },
    {
      name: 'color2',
      type: 'string',
      default: "'#FF9FFC'",
      description: 'Secondary gradient color.',
    },
    {
      name: 'color3',
      type: 'string',
      default: "'#FFFFFF'",
      description: 'Highlight and crest color.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.35',
      description: 'Controls the animation speed.',
    },
    {
      name: 'scale',
      type: 'number',
      default: '4',
      description: 'Controls the scale of the molten pattern.',
    },
    {
      name: 'detail',
      type: 'number',
      default: '3',
      description: 'Controls the number of distortion iterations.',
    },
    {
      name: 'glow',
      type: 'number',
      default: '1.6',
      description: 'Controls the intensity of the glowing core.',
    },
    {
      name: 'coreSize',
      type: 'number',
      default: '0.1',
      description: 'Controls the size of the glowing core.',
    },
    {
      name: 'swirl',
      type: 'number',
      default: '1',
      description: 'Controls the amount of swirling distortion.',
    },
    {
      name: 'fold',
      type: 'number',
      default: '-0.2',
      description: 'Controls the folding and warping of the surface.',
    },
    {
      name: 'blackPoint',
      type: 'number',
      default: '0.05',
      description: 'Controls the darkness threshold.',
    },
    {
      name: 'brightness',
      type: 'number',
      default: '1.3',
      description: 'Controls overall brightness.',
    },
    {
      name: 'colorMode',
      type: "'molten' | 'ember' | 'frost'",
      default: "'molten'",
      description: 'Selects the gradient behavior of the effect.',
    },
    {
      name: 'grain',
      type: 'boolean',
      default: 'true',
      description: 'Adds animated grain to the surface.',
    },
    {
      name: 'grainIntensity',
      type: 'number',
      default: '0.05',
      description: 'Controls grain intensity.',
    },
    {
      name: 'mouseInteraction',
      type: 'boolean',
      default: 'true',
      description: 'Enables mouse-controlled distortion.',
    },
    {
      name: 'mouseStrength',
      type: 'number',
      default: '0.3',
      description: 'Controls the strength of mouse interaction.',
    },
    {
      name: 'opacity',
      type: 'number',
      default: '1',
      description: 'Controls the overall opacity.',
    },
    {
      name: 'backgroundColor',
      type: 'string',
      default: "'#FFFFFF'",
      description: 'Background color used in light mode.',
    },
    {
      name: 'lightMode',
      type: 'boolean',
      default: 'false',
      description: 'Switches the shader into light-mode rendering.',
    },
  ],

  usage: `
<MoltenMetal
  color1="#5227FF"
  color2="#FF9FFC"
  color3="#FFFFFF"
  speed={0.35}
  scale={4}
  detail={3}
  glow={1.6}
  mouseInteraction
/>
`,

  code: `
import MoltenMetal from './MoltenMetal'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <MoltenMetal
        color1="#5227FF"
        color2="#FF9FFC"
        color3="#FFFFFF"
        speed={0.35}
        scale={4}
        detail={3}
        glow={1.6}
        mouseInteraction
      />
    </div>
  )
}
`,
},
{
  slug: 'infinite-spiral',
  name: 'InfiniteSpiral',
  category: '3D',
  tagline: 'Interactive infinite spiral gallery',
  description:
    'A continuously animated 3D image spiral with depth, perspective, drag control, scroll interaction, mouse-friendly navigation, fading, blur, and customizable card styling.',

  preview: InfiniteSpiral,
    sourcePath: 'InfiniteSpiralItem.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'No package to install',

  dependencies: [],

  props: [
    {
      name: 'items',
      type: 'Array<string | InfiniteSpiralItem>',
      default: '[]',
      description: 'Images or image objects displayed in the spiral.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.55',
      description: 'Controls the automatic spiral movement speed.',
    },
    {
      name: 'direction',
      type: "'up' | 'down'",
      default: "'up'",
      description: 'Controls the direction of automatic movement.',
    },
    {
      name: 'animationMode',
      type: "'auto' | 'drag' | 'scroll' | 'all'",
      default: "'auto'",
      description: 'Controls how the spiral can be animated.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '170',
      description: 'Controls the radius of the spiral.',
    },
    {
      name: 'cardWidth',
      type: 'number',
      default: '100',
      description: 'Width of each image card.',
    },
    {
      name: 'cardHeight',
      type: 'number',
      default: '100',
      description: 'Height of each image card.',
    },
    {
      name: 'verticalSpacing',
      type: 'number',
      default: '60',
      description: 'Vertical spacing between cards.',
    },
    {
      name: 'perspective',
      type: 'number',
      default: '1000',
      description: 'Controls the CSS 3D perspective depth.',
    },
    {
      name: 'cardsPerTurn',
      type: 'number',
      default: '7',
      description: 'Number of cards distributed around each spiral turn.',
    },
    {
      name: 'rotation',
      type: 'number',
      default: '0',
      description: 'Initial rotation of the spiral.',
    },
    {
      name: 'cardTilt',
      type: 'number',
      default: '0',
      description: 'Controls the rotation of individual cards.',
    },
    {
      name: 'cardRadius',
      type: 'number',
      default: '10',
      description: 'Border radius of each image card.',
    },
    {
      name: 'centerScale',
      type: 'number',
      default: '1.2',
      description: 'Scale multiplier applied to cards near the center.',
    },
    {
      name: 'edgeFade',
      type: 'number',
      default: '0.3',
      description: 'Controls how quickly cards fade toward the edges.',
    },
    {
      name: 'edgeBlur',
      type: 'number',
      default: '6',
      description: 'Controls blur applied to cards near the edges.',
    },
    {
      name: 'pauseOnHover',
      type: 'boolean',
      default: 'true',
      description: 'Pauses automatic movement while hovering.',
    },
    {
      name: 'imageFit',
      type: 'CSSProperties["objectFit"]',
      default: "'cover'",
      description: 'Controls how images fit inside their cards.',
    },
    {
      name: 'grayscale',
      type: 'number',
      default: '0',
      description: 'Controls the grayscale amount of the images.',
    },
    {
      name: 'className',
      type: 'string',
      default: "''",
      description: 'Additional CSS classes applied to the container.',
    },
  ],

  usage: `
<InfiniteSpiral
  items={[
    '/images/one.jpg',
    '/images/two.jpg',
    '/images/three.jpg',
    '/images/four.jpg',
    '/images/five.jpg',
  ]}
  speed={0.55}
  direction="up"
  animationMode="all"
  radius={170}
  cardWidth={120}
  cardHeight={120}
/>
`,

  code: `
import InfiniteSpiral from './InfiniteSpiral'

const items = [
  '/images/one.jpg',
  '/images/two.jpg',
  '/images/three.jpg',
  '/images/four.jpg',
  '/images/five.jpg',
  '/images/six.jpg',
  '/images/seven.jpg',
]

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <InfiniteSpiral
        items={items}
        speed={0.55}
        direction="up"
        animationMode="all"
        radius={170}
        cardWidth={120}
        cardHeight={120}
        verticalSpacing={60}
        perspective={1000}
        cardsPerTurn={7}
        centerScale={1.2}
        edgeFade={0.3}
        edgeBlur={6}
        pauseOnHover
      />
    </div>
  )
}
`,
},
{
  slug: 'gradient-waves',
  name: 'GradientWaves',
  category: 'Backgrounds',
  tagline: 'Interactive 3D gradient waves',
  description:
    'A WebGL gradient wave background with animated terrain, customizable colors, depth, fog, grain, and mouse-controlled parallax.',

  preview: GradientWaves,
    sourcePath: 'GradientWavesDetail.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install ogl',

  dependencies: ['ogl'],

  props: [
    {
      name: 'horizonColor',
      type: 'string',
      default: "'#5227FF'",
      description: 'Color of the distant horizon.',
    },
    {
      name: 'waveColor',
      type: 'string',
      default: "'#FF9FFC'",
      description: 'Primary color of the waves.',
    },
    {
      name: 'crestColor',
      type: 'string',
      default: "'#FFFFFF'",
      description: 'Color used on the wave crests.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '0.4',
      description: 'Controls the animation speed.',
    },
    {
      name: 'amplitude',
      type: 'number',
      default: '2.5',
      description: 'Controls wave height and intensity.',
    },
    {
      name: 'waveScale',
      type: 'number',
      default: '0.6',
      description: 'Controls the scale of the wave pattern.',
    },
    {
      name: 'waveRatio',
      type: 'number',
      default: '0.9',
      description: 'Controls the horizontal-to-vertical wave ratio.',
    },
    {
      name: 'swell',
      type: 'number',
      default: '35',
      description: 'Controls large-scale wave swelling.',
    },
    {
      name: 'turbulence',
      type: 'number',
      default: '20',
      description: 'Controls wave turbulence.',
    },
    {
      name: 'tilt',
      type: 'number',
      default: '1.11',
      description: 'Controls the camera tilt.',
    },
    {
      name: 'zoom',
      type: 'number',
      default: '1',
      description: 'Controls the camera zoom.',
    },
    {
      name: 'height',
      type: 'number',
      default: '5.5',
      description: 'Controls the base height of the waves.',
    },
    {
      name: 'fogDepth',
      type: 'number',
      default: '15',
      description: 'Controls atmospheric depth and fading.',
    },
    {
      name: 'detail',
      type: "'low' | 'medium' | 'high'",
      default: "'medium'",
      description: 'Controls raymarching detail and rendering quality.',
    },
    {
      name: 'brightness',
      type: 'number',
      default: '1',
      description: 'Controls overall brightness.',
    },
    {
      name: 'opacity',
      type: 'number',
      default: '1',
      description: 'Controls overall opacity.',
    },
    {
      name: 'mouseInteraction',
      type: 'boolean',
      default: 'true',
      description: 'Enables mouse-controlled camera movement.',
    },
    {
      name: 'parallaxStrength',
      type: 'number',
      default: '0.5',
      description: 'Controls the strength of mouse parallax.',
    },
    {
      name: 'grain',
      type: 'boolean',
      default: 'true',
      description: 'Adds animated grain to the waves.',
    },
    {
      name: 'grainIntensity',
      type: 'number',
      default: '0.05',
      description: 'Controls the intensity of the grain effect.',
    },
  ],

  usage: `
<GradientWaves
  horizonColor="#5227FF"
  waveColor="#FF9FFC"
  crestColor="#FFFFFF"
  speed={0.4}
  amplitude={2.5}
  waveScale={0.6}
  mouseInteraction
  parallaxStrength={0.5}
/>
`,

  code: `
import GradientWaves from './GradientWaves'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <GradientWaves
        horizonColor="#5227FF"
        waveColor="#FF9FFC"
        crestColor="#FFFFFF"
        speed={0.4}
        amplitude={2.5}
        waveScale={0.6}
        mouseInteraction
        parallaxStrength={0.5}
      />
    </div>
  )
}
`,
},
{
  slug: 'depth-carousel',
  name: 'DepthCarousel',
  category: '3D',
  tagline: 'Layered 3D image carousel',
  description:
    'A draggable 3D image carousel with depth, perspective, tilt, autoplay, wheel control, keyboard navigation, and smooth GSAP transitions.',
  preview: DepthCarousel,
    sourcePath: 'DepthCarousel.tsx',
  previewBackground: 'dark',
  previewFill: true,
  new: true,

  installCommand: 'npm install gsap',

  dependencies: ['gsap'],

  props: [
    {
      name: 'items',
      type: 'DepthCarouselItem[]',
      default: 'default images',
      description: 'Images displayed inside the carousel.',
    },
    {
      name: 'cardWidth',
      type: 'number',
      default: '300',
      description: 'Width of each carousel card.',
    },
    {
      name: 'cardHeight',
      type: 'number',
      default: '380',
      description: 'Height of each carousel card.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '18',
      description: 'Border radius of each card.',
    },
    {
      name: 'tint',
      type: 'string',
      default: "'#05060a'",
      description: 'Tint color applied over the cards.',
    },
    {
      name: 'depth',
      type: 'number',
      default: '220',
      description: 'Controls the 3D depth between cards.',
    },
    {
      name: 'spread',
      type: 'number',
      default: '90',
      description: 'Controls the horizontal spacing between cards.',
    },
    {
      name: 'tilt',
      type: 'number',
      default: '22',
      description: 'Controls the Y-axis card tilt.',
    },
    {
      name: 'tiltDirection',
      type: "'left' | 'right'",
      default: "'right'",
      description: 'Direction of the card tilt.',
    },
    {
      name: 'perspective',
      type: 'number',
      default: '1400',
      description: 'CSS 3D perspective distance.',
    },
    {
      name: 'visibleCards',
      type: 'number',
      default: '4',
      description: 'Number of cards visible around the active card.',
    },
    {
      name: 'falloff',
      type: 'number',
      default: '0.2',
      description: 'Controls brightness and overlay falloff with depth.',
    },
    {
      name: 'blur',
      type: 'number',
      default: '6',
      description: 'Maximum blur applied to cards farther from the active card.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '700',
      description: 'GSAP transition duration in milliseconds.',
    },
    {
      name: 'ease',
      type: 'string',
      default: "'power3.out'",
      description: 'GSAP easing function.',
    },
    {
      name: 'autoplay',
      type: 'boolean',
      default: 'false',
      description: 'Automatically advances through the carousel.',
    },
    {
      name: 'autoplayDelay',
      type: 'number',
      default: '3200',
      description: 'Delay between autoplay transitions in milliseconds.',
    },
    {
      name: 'loop',
      type: 'boolean',
      default: 'true',
      description: 'Allows the carousel to loop continuously.',
    },
    {
      name: 'showControls',
      type: 'boolean',
      default: 'true',
      description: 'Shows previous and next navigation buttons.',
    },
    {
      name: 'showIndicators',
      type: 'boolean',
      default: 'true',
      description: 'Shows slide indicators at the bottom.',
    },
  ],

  usage: `
<DepthCarousel
  cardWidth={300}
  cardHeight={380}
  depth={220}
  spread={90}
  tilt={22}
  visibleCards={4}
  autoplay
/>
`,

  code: `
import DepthCarousel from './DepthCarousel'

export default function Example() {
  return (
    <div className="h-[600px] w-full">
      <DepthCarousel
        cardWidth={300}
        cardHeight={380}
        depth={220}
        spread={90}
        tilt={22}
        visibleCards={4}
        autoplay
      />
    </div>
  )
}
`,
},
  {
    slug: 'flip-card-3d',
    name: 'FlipCard3D',
    category: '3D',
    tagline: 'True 3D flip on hover',
    description:
      'Two absolutely-positioned faces share a 3D-transformed parent. Hovering rotates the parent 180° on the Y axis, backface-visibility hides the reverse side.',
    preview: FlipCard3D,
    sourcePath: 'FlipCard3D.tsx',
    previewBackground: 'grid',
    installCommand: 'npm install clsx',
    dependencies: [],
    props: [
      { name: 'front', type: 'ReactNode', default: '—', description: 'Content for the front face.' },
      { name: 'back', type: 'ReactNode', default: '—', description: 'Content for the back face.' },
    ],
    usage: `import FlipCard3D from './FlipCard3D'

<FlipCard3D front={<span>Hover to flip</span>} back={<span>Face two</span>} />`,
    code: `export default function FlipCard3D({ front, back }: { front: React.ReactNode; back: React.ReactNode }) {
  return (
    <div className="group h-40 w-56 [perspective:1000px]">
      <div className="relative h-full w-full rounded-xl transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div className="absolute inset-0 flex items-center justify-center rounded-xl border border-white/10 bg-neutral-900 [backface-visibility:hidden]">
          {front}
        </div>
        <div className="absolute inset-0 flex items-center justify-center rounded-xl border border-white/10 bg-neutral-800 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {back}
        </div>
      </div>
    </div>
  )
}`,
  },
  {
    slug: 'perspective-grid',
    name: 'PerspectiveGrid',
    category: '3D',
    tagline: 'Receding floor-grid tunnel',
    description:
      'A single grid layer is rotated on the X axis from its bottom edge, producing a Tron-style vanishing floor, then panned continuously for motion.',
    preview: PerspectiveGrid,
    sourcePath: 'PerspectiveGrid.tsx',
    previewBackground: 'plain',
    previewFill: true,
    installCommand: 'npm install clsx',
    dependencies: [],
    props: [
      { name: 'tint', type: 'string', default: "'#7c5cff'", description: 'Grid line color.' },
      { name: 'speed', type: 'number', default: '6', description: 'Pan duration in seconds.' },
    ],
    usage: `import PerspectiveGrid from './PerspectiveGrid'

<div className="relative h-64">
  <PerspectiveGrid />
</div>`,
    code: `export default function PerspectiveGrid() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-black [perspective:300px]">
      <div className="absolute inset-x-0 bottom-0 h-2/3 [transform:rotateX(75deg)] [transform-origin:bottom]">
        <div
          className="h-full w-full animate-[grid-pan_6s_linear_infinite]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #7c5cff33 1px, transparent 1px), linear-gradient(to bottom, #7c5cff33 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>
      <style>{\`
        @keyframes grid-pan {
          from { background-position: 0 0; }
          to { background-position: 28px 28px; }
        }
      \`}</style>
    </div>
  )
}`,
  },
]

export function getComponentBySlug(slug: string) {
  return components.find((c) => c.slug === slug)
}
