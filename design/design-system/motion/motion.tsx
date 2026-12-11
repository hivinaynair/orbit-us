/**
 * OrbitUs motion kit for the Expo app (React Native).
 * Spec: "OrbitUs mobile motion spec" doc. Method: animate-expo (Emil Kowalski).
 *
 * Install with Expo so versions match the SDK:
 *   npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler \
 *     expo-haptics react-native-svg react-native-keyboard-controller
 * Root _layout: wrap in <GestureHandlerRootView style={{flex:1}}> and <KeyboardProvider>.
 * Feel is judged on a release build on the slowest Android you support, never in Expo Go.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  Easing, FadeInDown, FadeOutDown, FadeIn, FadeOut, LinearTransition, ReduceMotion,
  cancelAnimation, interpolate, Extrapolation, useAnimatedProps, useAnimatedStyle,
  useReducedMotion, useSharedValue, withSequence, withSpring, withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import * as Haptics from 'expo-haptics';
import Svg, { Circle } from 'react-native-svg';

/* ------------------------------------------------------------------ tokens */
export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);      // entering / leaving
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);  // moving on screen
export const EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1);    // in-screen sheets
export const CSS_EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const CSS_EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

export const DUR = { press: 120, small: 150, tick: 200, enter: 250, exit: 200, move: 250, flip: 450, ring: 700 } as const;
export const STAGGER = 40; // ms per item, max 6 items

export const SPRING = {
  settle: { duration: 400, dampingRatio: 1, reduceMotion: ReduceMotion.System },
  snap: { duration: 400, dampingRatio: 0.8, reduceMotion: ReduceMotion.System },
  sheet: { duration: 300, dampingRatio: 0.8, reduceMotion: ReduceMotion.System },
  dismiss: { duration: 300, dampingRatio: 1, overshootClamping: true, reduceMotion: ReduceMotion.System },
} as const;

/* ----------------------------------------------------------------- haptics */
// One per semantic event, same frame as the visual, never the only feedback.
export const haptic = {
  select: () => Haptics.selectionAsync(),
  light: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  medium: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  success: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  error: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
};

/* ---------------------------------------------------- worklet helpers */
export function project(velocity: number, rate = 0.998) {
  'worklet';
  return ((velocity / 1000) * rate) / (1 - rate);
}
export function rubberband(over: number, dim: number, c = 0.55) {
  'worklet';
  return (over * dim * c) / (dim + c * Math.abs(over));
}

/* ------------------------------------------------------------ PressableScale
 * Every pressable: feedback on press-in, 0.97 scale, 120ms. A CSS transition is the whole implementation. */
export function PressableScale({ onPress, children, style, disabled, hapticOnPress }: {
  onPress?: () => void; children: React.ReactNode; style?: ViewStyle; disabled?: boolean;
  hapticOnPress?: keyof typeof haptic;
}) {
  const [pressed, setPressed] = useState(false);
  const reduced = useReducedMotion();
  return (
    <Pressable
      disabled={disabled}
      onPress={() => { if (hapticOnPress) haptic[hapticOnPress](); onPress?.(); }}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      hitSlop={12}
      pressRetentionOffset={16}
    >
      <Animated.View style={[style, s.press, pressed && !reduced && s.pressed, pressed && reduced && s.pressedReduced]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}

/* ------------------------------------------------------- entering / exiting
 * Module-scope builders (rebuilding them in render costs every re-render). */
export const TOAST_ENTER = FadeInDown.duration(DUR.enter).easing(EASE_OUT).reduceMotion(ReduceMotion.System);
export const TOAST_EXIT = FadeOutDown.duration(DUR.exit).easing(EASE_OUT).reduceMotion(ReduceMotion.System);
export const FADE_IN = FadeIn.duration(DUR.small).easing(EASE_OUT);
export const FADE_OUT = FadeOut.duration(DUR.exit).easing(EASE_OUT);
export const LIST_REFLOW = LinearTransition.duration(DUR.tick);
/** Stagger for lists the user asked for (search results, feedback points). Never on virtualized rows. */
export function staggerIn(index: number) {
  return FadeInDown.duration(DUR.enter).easing(EASE_OUT).delay(Math.min(index, 5) * STAGGER).reduceMotion(ReduceMotion.System);
}

/* --------------------------------------------------------------- StepTick
 * Today's orbit step: circle fills, tick draws, title dims. State-driven, so CSS transitions. */
export function StepCircle({ done, children }: { done: boolean; children: React.ReactNode }) {
  useEffect(() => { if (done) haptic.light(); }, [done]);
  return (
    <Animated.View style={[s.stepCircle, done && s.stepCircleDone]}>
      <Animated.View style={[s.tick, done ? s.tickOn : s.tickOff]}>{children}</Animated.View>
    </Animated.View>
  );
}

/* ---------------------------------------------------------------- MoodFace
 * Check-in and journal: the picked sun face pops once, others dim. */
const POP = { '0%': { transform: [{ scale: 1 }] }, '45%': { transform: [{ scale: 1.08 }] }, '100%': { transform: [{ scale: 1 }] } };
export function MoodFace({ selected, dimmed, onPress, children }: {
  selected: boolean; dimmed: boolean; onPress: () => void; children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <Pressable onPress={() => { haptic.select(); onPress(); }} hitSlop={8}>
      <Animated.View
        style={[
          { opacity: dimmed ? 0.5 : 1, transitionProperty: 'opacity', transitionDuration: DUR.small, transitionTimingFunction: CSS_EASE_OUT },
          selected && !reduced && { animationName: POP, animationDuration: 260, animationTimingFunction: CSS_EASE_OUT },
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}

/* ------------------------------------------------------------------- Shake
 * Wrong OTP / wrong PIN. Reduced motion: no shake, the red border and message carry it. */
export function useShake() {
  const x = useSharedValue(0);
  const reduced = useReducedMotion();
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  const shake = () => {
    haptic.error();
    if (reduced) return;
    const t = { duration: 50, easing: EASE_IN_OUT };
    x.set(withSequence(withTiming(-8, t), withTiming(8, t), withTiming(-6, t), withTiming(6, t), withTiming(-3, t), withTiming(0, t)));
  };
  return { style, shake };
}

/* --------------------------------------------------------------- TarotCard
 * Tap or flick up to turn. Flip on Y with perspective; the finger drag rubber-bands.
 * Reduced motion: 200ms crossfade from back to face. */
export function TarotCard({ back, face, onTurned, height = 300 }: {
  back: React.ReactNode; face: React.ReactNode; onTurned?: () => void; height?: number;
}) {
  const reduced = useReducedMotion();
  const turn = useSharedValue(0);   // 0 = back, 1 = face
  const y = useSharedValue(0);
  const startY = useSharedValue(0);

  const flip = () => {
    'worklet';
    if (turn.get() > 0) return;
    turn.set(withTiming(1, { duration: reduced ? DUR.tick : DUR.flip, easing: EASE_IN_OUT }, (done) => {
      if (done) { scheduleOnRN(haptic.light); if (onTurned) scheduleOnRN(onTurned); }
    }));
  };

  const pan = useMemo(() => Gesture.Pan()
    .activeOffsetY([-10, 10])
    .onStart(() => { cancelAnimation(y); startY.set(y.get()); })
    .onUpdate((e) => { const n = startY.get() + e.translationY; y.set(n < 0 ? rubberband(n, height) : rubberband(n, height, 0.3)); })
    .onEnd((e) => {
      if (y.get() + project(e.velocityY) < -height * 0.25) flip();
      y.set(withSpring(0, { ...SPRING.snap, velocity: e.velocityY }));
    }), [height, reduced]);
  const tap = useMemo(() => Gesture.Tap().onEnd(() => flip()), [reduced]);
  const gesture = useMemo(() => Gesture.Exclusive(pan, tap), [pan, tap]);

  const lift = useAnimatedStyle(() => ({
    transform: [{ translateY: y.get() }, { scale: reduced ? 1 : interpolate(turn.get(), [0, 0.5, 1], [1, 1.03, 1]) }],
  }));
  const backStyle = useAnimatedStyle(() => reduced
    ? { opacity: 1 - turn.get() }
    : { transform: [{ perspective: 800 }, { rotateY: `${turn.get() * 180}deg` }], backfaceVisibility: 'hidden' as const });
  const faceStyle = useAnimatedStyle(() => reduced
    ? { opacity: turn.get() }
    : { transform: [{ perspective: 800 }, { rotateY: `${turn.get() * 180 - 180}deg` }], backfaceVisibility: 'hidden' as const });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[{ height }, lift]} accessibilityRole="button" accessibilityLabel="Turn today's card">
        <Animated.View style={[StyleSheet.absoluteFill, backStyle]}>{back}</Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, faceStyle]}>{face}</Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

/* ---------------------------------------------------------------- LensTabs
 * Vedic / Western / Health. Absolute, childless pill: the one sanctioned width animation. */
export function useLensPill(active: string, layouts: Record<string, { x: number; width: number }>) {
  const x = useSharedValue(0);
  const w = useSharedValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const l = layouts[active];
    if (!l) return;
    const t = { duration: reduced ? 0 : DUR.move, easing: EASE_IN_OUT };
    x.set(withTiming(l.x, t));
    w.set(withTiming(l.width, t));
  }, [active, layouts, reduced]);
  return useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }], width: w.get() }));
}
// Fire haptic.select() on the press, not when the pill lands. Lens content crossfades (FADE_IN / FADE_OUT), no slide.

/* ---------------------------------------------------------------- GunaRing
 * Fills 0 → score on the FIRST view only (pass animate=false afterwards, and for low scores).
 * Ring is SVG; strokeDashoffset via animatedProps keeps it on the UI thread. */
const ACircle = Animated.createAnimatedComponent(Circle);
export function GunaRing({ score, max = 36, size = 112, stroke = 10, animate, color, track }: {
  score: number; max?: number; size?: number; stroke?: number; animate: boolean; color: string; track: string;
}) {
  const reduced = useReducedMotion();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = useSharedValue(animate && !reduced ? 0 : score / max);
  useEffect(() => {
    if (animate && !reduced) p.set(withTiming(score / max, { duration: DUR.ring, easing: EASE_OUT }));
    else p.set(score / max);
  }, [score, max, animate, reduced]);
  const props = useAnimatedProps(() => ({ strokeDashoffset: c * (1 - p.get()) }));
  return (
    <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
      <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
      <ACircle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
        strokeLinecap="round" strokeDasharray={`${c} ${c}`} animatedProps={props} />
    </Svg>
  );
}

/* ------------------------------------------------------------ SwipeToDelete
 * Journal entries. Velocity OR distance commits; else spring home. List closes the gap with LIST_REFLOW. */
export function SwipeToDelete({ width, onDelete, children }: { width: number; onDelete: () => void; children: React.ReactNode }) {
  const x = useSharedValue(0);
  const start = useSharedValue(0);
  const pan = useMemo(() => Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onStart(() => { cancelAnimation(x); start.set(x.get()); })
    .onUpdate((e) => { x.set(Math.min(0, start.get() + e.translationX)); })
    .onEnd((e) => {
      if (x.get() + project(e.velocityX) < -width * 0.4) {
        scheduleOnRN(haptic.medium);
        x.set(withTiming(-width, { duration: DUR.tick, easing: EASE_OUT }, (f) => { if (f) scheduleOnRN(onDelete); }));
      } else {
        x.set(withSpring(0, { ...SPRING.settle, velocity: e.velocityX }));
      }
    }), [width, onDelete]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  return <GestureDetector gesture={pan}><Animated.View style={style}>{children}</Animated.View></GestureDetector>;
}

/* -------------------------------------------------------------- Celebrate
 * Both finished / milestones: rare, so it may take longer. Pose settles in, the new star draws, twinkles twice.
 * Play once per day; never loop on screens people stay on. */
export function useCelebrate() {
  const reduced = useReducedMotion();
  const pose = useSharedValue(reduced ? 1 : 0);
  const star = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    haptic.success();
    if (reduced) return;
    pose.set(withSpring(1, SPRING.settle));
    star.set(withTiming(1, { duration: 600, easing: EASE_OUT }));
  }, [reduced]);
  const poseStyle = useAnimatedStyle(() => ({
    opacity: pose.get(),
    transform: [{ scale: interpolate(pose.get(), [0, 1], [0.95, 1], Extrapolation.CLAMP) }],
  }));
  return { poseStyle, starProgress: star };
}

/* ------------------------------------------------------------------ Screens
 * Expo Router: never rebuild transitions in JS.
 *   <Stack screenOptions={{ animation: reduced ? 'fade' : 'default' }} />
 *   detail sheets (Koota, Rajju, confirms): presentation: 'formSheet', sheetAllowedDetents: 'fitToContents', sheetGrabberVisible: true
 *   new journal entry: presentation: 'modal'
 *   tabs: NativeTabs from 'expo-router/unstable-native-tabs' — no animation between tabs.
 * Chat input: useReanimatedKeyboardAnimation() from react-native-keyboard-controller, translateY = height.
 */

const s = StyleSheet.create({
  press: { transitionProperty: ['transform', 'opacity'], transitionDuration: DUR.press, transitionTimingFunction: CSS_EASE_OUT } as any,
  pressed: { transform: [{ scale: 0.97 }] },
  pressedReduced: { opacity: 0.85 },
  stepCircle: {
    width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'transparent', transitionProperty: 'backgroundColor', transitionDuration: DUR.small, transitionTimingFunction: CSS_EASE_OUT,
  } as any,
  stepCircleDone: { backgroundColor: '#017272' },
  tick: { transitionProperty: ['opacity', 'transform'], transitionDuration: DUR.tick, transitionTimingFunction: CSS_EASE_OUT } as any,
  tickOn: { opacity: 1, transform: [{ scale: 1 }] },
  tickOff: { opacity: 0, transform: [{ scale: 0.9 }] },
});
