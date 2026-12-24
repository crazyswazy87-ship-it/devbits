import {
  MotionValue,
  motion,
  useSpring,
  useTransform,
} from 'motion/react';
import type React from 'react';
import { useEffect } from 'react';

type PlaceValue = number | '.';

interface NumberProps {
  mv: MotionValue<number>;
  number: number;
  height: number;
}

function Number({ mv, number, height }: NumberProps) {
  const y = useTransform(mv, (latest) => {
    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;

    let memo = offset * height;

    if (offset > 5) {
      memo -= 10 * height;
    }

    return memo;
  });

  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <motion.span style={{ ...baseStyle, y }}>
      {number}
    </motion.span>
  );
}

function normalizeNearInteger(num: number): number {
  const nearest = Math.round(num);
  const tolerance = 1e-9 * Math.max(1, Math.abs(num));

  return Math.abs(num - nearest) < tolerance
    ? nearest
    : num;
}

function getValueRoundedToPlace(
  value: number,
  place: number
): number {
  const scaled = value / place;

  return Math.floor(
    normalizeNearInteger(scaled)
  );
}

interface DigitProps {
  place: PlaceValue;
  value: number;
  height: number;
  digitStyle?: React.CSSProperties;
}

function Digit({
  place,
  value,
  height,
  digitStyle,
}: DigitProps) {
  const valueRoundedToPlace = place === '.' ? 0 : getValueRoundedToPlace(value, place)
  const animatedValue = useSpring(valueRoundedToPlace)

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace)
  }, [animatedValue, valueRoundedToPlace])

  if (place === '.') {
    return (
      <span
        className="relative inline-flex items-center justify-center"
        style={{
          height,
          width: 'fit-content',
          ...digitStyle,
        }}
      >
        .
      </span>
    )
  }

  const defaultStyle: React.CSSProperties = {
    height,
    position: 'relative',
    width: '1ch',
    fontVariantNumeric: 'tabular-nums',
  };

  return (
    <span
      className="relative inline-flex overflow-hidden"
      style={{
        ...defaultStyle,
        ...digitStyle,
      }}
    >
      {Array.from({ length: 10 }, (_, index) => (
        <Number
          key={index}
          mv={animatedValue}
          number={index}
          height={height}
        />
      ))}
    </span>
  );
}

interface CounterProps {
  value?: number;
  fontSize?: number;
  padding?: number;
  places?: PlaceValue[];
  gap?: number;
  borderRadius?: number;
  horizontalPadding?: number;
  textColor?: string;
  fontWeight?: React.CSSProperties['fontWeight'];
  containerStyle?: React.CSSProperties;
  counterStyle?: React.CSSProperties;
  digitStyle?: React.CSSProperties;
  gradientHeight?: number;
  gradientFrom?: string;
  gradientTo?: string;
  topGradientStyle?: React.CSSProperties;
  bottomGradientStyle?: React.CSSProperties;
}

function getAutomaticPlaces(value: number): PlaceValue[] {
  const safeValue = globalThis.globalThis.globalThis.globalThis.globalThis.globalThis.Number.isFinite(value)
    ? value
    : 0;

  const stringValue = safeValue.toString();

  return Array.from(stringValue).map(
    (character, index, characters) => {
      if (character === '.') {
        return '.';
      }

      const dotIndex = characters.indexOf('.');
      const isInteger = dotIndex === -1;

      const exponent = isInteger
        ? characters.length - index - 1
        : index < dotIndex
          ? dotIndex - index - 1
          : -(index - dotIndex);

      return 10 ** exponent;
    }
  );
}

export default function Counter({
  value = 1,
  fontSize = 100,
  padding = 0,
  places,
  gap = 8,
  borderRadius = 4,
  horizontalPadding = 8,
  textColor = 'inherit',
  fontWeight = 'inherit',
  containerStyle,
  counterStyle,
  digitStyle,
  gradientHeight = 16,
  gradientFrom = 'black',
  gradientTo = 'transparent',
  topGradientStyle,
  bottomGradientStyle,
}: CounterProps) {
  const safeValue = globalThis.Number.isFinite(value)
    ? value
    : 0;

  const resolvedPlaces =
    places ?? getAutomaticPlaces(safeValue);

  const height = fontSize + padding;

  const defaultContainerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'inline-block',
  };

  const defaultCounterStyle: React.CSSProperties = {
    fontSize,
    display: 'flex',
    gap,
    overflow: 'hidden',
    borderRadius,
    paddingLeft: horizontalPadding,
    paddingRight: horizontalPadding,
    lineHeight: 1,
    color: textColor,
    fontWeight,
    direction: 'ltr',
  };

  const gradientContainerStyle: React.CSSProperties = {
    pointerEvents: 'none',
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  };

  const defaultTopGradientStyle: React.CSSProperties = {
    height: gradientHeight,
    background: `linear-gradient(
      to bottom,
      ${gradientFrom},
      ${gradientTo}
    )`,
  };

  const defaultBottomGradientStyle: React.CSSProperties = {
    height: gradientHeight,
    background: `linear-gradient(
      to top,
      ${gradientFrom},
      ${gradientTo}
    )`,
  };

  return (
    <span
      style={{
        ...defaultContainerStyle,
        ...containerStyle,
      }}
    >
      <span
        style={{
          ...defaultCounterStyle,
          ...counterStyle,
        }}
      >
        {resolvedPlaces.map((place, index) => (
          <Digit
            key={`${place}-${index}`}
            place={place}
            value={safeValue}
            height={height}
            digitStyle={digitStyle}
          />
        ))}
      </span>

      <span style={gradientContainerStyle}>
        <span
          style={
            topGradientStyle ??
            defaultTopGradientStyle
          }
        />

        <span
          style={
            bottomGradientStyle ??
            defaultBottomGradientStyle
          }
        />
      </span>
    </span>
  );
}