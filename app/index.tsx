import { Link } from 'expo-router';
import type { Href } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useRef } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import type { ComponentRef, MutableRefObject, ReactNode } from 'react';
import type { DimensionValue, LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';

import { AppText } from '@/components/AppText';
import { FeatureCard } from '@/components/FeatureCard';
import { Header } from '@/components/Header';
import { HeroPreview } from '@/components/HeroPreview';
import { Icon } from '@/components/Icon';
import { Logo } from '@/components/Logo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, fonts, layout, radius, spacing } from '@/constants/Colors';
import { FEATURES, PLANS, TOOLS } from '@/constants/Features';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type Length = DimensionValue;

const stats = [
  { value: '4', label: 'AI tools built for the job' },
  { value: '7', label: 'Indian languages, per post' },
  { value: '6', label: 'Platforms supported' },
  { value: '₹0', label: 'To start on the Free plan' },
];

const steps = [
  {
    number: '01',
    title: 'Pick the job',
    description:
      'Caption, hashtags, reel script or a local ad. The form asks only for what that job needs.',
  },
  {
    number: '02',
    title: 'Set the brief',
    description:
      'Platform, language, tone and topic — the four choices that change how a post reads.',
  },
  {
    number: '03',
    title: 'Plan the month',
    description:
      'Send the result to your calendar and track every post as draft or published.',
  },
];

const calendarPoints = [
  'A month view that fits a phone without pinch-zoom',
  'Draft and published status on every entry',
  'Add a post in three taps, even offline at an idea stage',
];

const previewPlans = PLANS.filter((plan) => plan.id === 'free' || plan.id === 'starter' || plan.id === 'creator');

export default function LandingPage() {
  const { isDesktop, isTablet, isPhone, gutter, width } = useBreakpoint();
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const featuresY = useRef(0);
  const toolsY = useRef(0);

  const scrollTo = (y: number) => {
    scrollRef.current?.scrollTo({ y: Math.max(0, y - 16), animated: !reduceMotion });
  };

  const captureY =
    (ref: React.MutableRefObject<number>) =>
    (event: LayoutChangeEvent) => {
      ref.current = event.nativeEvent.layout.y;
    };

  const heroSize = isDesktop ? 62 : isTablet ? 52 : width < 380 ? 34 : 38;
  const heroLineHeight = Math.round(heroSize * 1.06);
  const twoUp: Length = '48.6%';
  const threeUp: Length = '31.9%';

  return (
    <View style={styles.page}>
      <Header
        onPressFeatures={() => scrollTo(featuresY.current)}
        onPressTools={() => scrollTo(toolsY.current)}
      />
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <LinearGradient
            colors={['rgba(139, 92, 246, 0.20)', 'rgba(99, 102, 241, 0.06)', 'rgba(11, 11, 20, 0)']}
            start={{ x: 0.15, y: 0 }}
            end={{ x: 0.8, y: 1 }}
            style={styles.heroGlow}
          />
          <View style={styles.heroRule} />
          <Section
            style={{
              paddingTop: isDesktop ? 88 : 44,
              paddingBottom: isDesktop ? 96 : 48,
            }}
          >
            <View style={[styles.heroRow, isDesktop && styles.heroRowDesktop]}>
              <View style={styles.heroCopy}>
                <View style={styles.eyebrowPill}>
                  <View style={styles.eyebrowDot} />
                  <AppText variant="micro" tone="secondary">
                    Built for creators in India
                  </AppText>
                </View>

                <View style={styles.headline}>
                  <AppText
                    variant="display"
                    style={{ fontSize: heroSize, lineHeight: heroLineHeight, letterSpacing: -heroSize * 0.035 }}
                  >
                    Create smarter.
                  </AppText>
                  <AppText
                    variant="display"
                    style={{
                      fontSize: heroSize,
                      lineHeight: heroLineHeight,
                      letterSpacing: -heroSize * 0.035,
                      color: colors.accent,
                    }}
                  >
                    Grow faster.
                  </AppText>
                </View>

                <AppText variant="bodyLg" tone="secondary" style={styles.heroBody}>
                  Captions, hashtags, reel scripts and local ads in seven languages — planned on one
                  calendar. Built for the phone you already have.
                </AppText>

                <View style={[styles.heroActions, !isDesktop && styles.heroActionsPhone]}>
                  <PrimaryButton
                    label="Get started free"
                    href="/dashboard"
                    size="lg"
                    iconRight="arrow-forward"
                    fullWidth={!isDesktop}
                  />
                  <PrimaryButton
                    label="See pricing"
                    href="/pricing"
                    variant="secondary"
                    size="lg"
                    fullWidth={!isDesktop}
                  />
                </View>

                <View style={styles.trustRow}>
                  <TrustItem icon="checkmark" label="Free plan" />
                  <TrustItem icon="checkmark" label="No card required" />
                  <TrustItem icon="checkmark" label="Android and web" />
                </View>
              </View>

              <View style={[styles.heroVisual, isDesktop && styles.heroVisualDesktop]}>
                <HeroPreview />
              </View>
            </View>
          </Section>
        </View>

        <Section tight style={{ paddingTop: isDesktop ? 0 : 8 }}>
          <View style={styles.statsCard}>
            {stats.map((stat) => (
              <View
                key={stat.label}
                style={[
                  styles.statCell,
                  { flexBasis: isDesktop ? '24%' : '48%' },
                ]}
              >
                <AppText style={styles.statNumber}>{stat.value}</AppText>
                <AppText variant="micro" tone="tertiary" style={styles.statLabel}>
                  {stat.label}
                </AppText>
              </View>
            ))}
          </View>
        </Section>

        <Section onLayout={captureY(toolsY)}>
          <SectionHeading
            eyebrow="The toolkit"
            title="Four tools. One studio."
            description="Each tool asks for the inputs that change the answer. No blank prompt box, no guesswork about what to type."
            action={
              <PrimaryButton
                label="Open dashboard"
                href="/dashboard"
                variant="ghost"
                size="sm"
                iconRight="arrow-forward"
              />
            }
          />
          <View style={styles.grid}>
            {TOOLS.map((tool) => (
              <View key={tool.id} style={{ width: isPhone ? '100%' : twoUp }}>
                <FeatureCard
                  icon={tool.icon}
                  title={tool.title}
                  description={tool.description}
                  href={tool.href}
                  footer="Open tool"
                />
              </View>
            ))}
          </View>
        </Section>

        <View style={styles.band}>
          <Section>
            <View style={[styles.split, isDesktop && styles.splitDesktop]}>
              <View style={[styles.photoFrame, isDesktop && styles.photoFrameDesktop]}>
                <Image
                  source={require('../assets/images/creator-setup.jpg')}
                  style={styles.photo}
                  resizeMode="cover"
                  accessible
                  accessibilityLabel="A creator framing a shot with a camera against a lit circular backdrop"
                />
                <LinearGradient
                  colors={['rgba(11,11,20,0)', 'rgba(11,11,20,0.55)', 'rgba(11,11,20,0.92)']}
                  start={{ x: 0, y: 0.4 }}
                  end={{ x: 0, y: 1 }}
                  style={styles.photoOverlay}
                />
                <View style={styles.photoMeta}>
                  <Icon name="phone-portrait-outline" size={14} color={colors.accent} />
                  <AppText variant="micro" tone="secondary">
                    The studio you already have
                  </AppText>
                </View>
              </View>

              <View style={[styles.splitCopy, isDesktop && styles.splitCopyDesktop]}>
                <AppText variant="eyebrow" tone="accent">
                  Content calendar
                </AppText>
                <AppText variant="h1" style={styles.splitTitle}>
                  Plan the month,{'\n'}not just the post.
                </AppText>
                <AppText variant="body" tone="secondary" style={styles.splitBody}>
                  A caption is a minute of work. Posting consistently is the hard part. Keep every
                  idea, draft and published post on one month view — in the same studio that writes
                  it.
                </AppText>
                <View style={styles.pointList}>
                  {calendarPoints.map((point) => (
                    <View key={point} style={styles.pointRow}>
                      <View style={styles.pointIcon}>
                        <Icon name="checkmark" size={12} color={colors.accent} />
                      </View>
                      <AppText variant="small" tone="secondary" style={styles.pointText}>
                        {point}
                      </AppText>
                    </View>
                  ))}
                </View>
                <PrimaryButton
                  label="Open the calendar"
                  href="/calendar"
                  variant="secondary"
                  iconRight="arrow-forward"
                />
              </View>
            </View>
          </Section>
        </View>

        <Section onLayout={captureY(featuresY)}>
          <SectionHeading
            eyebrow="Why it works"
            title="Made for how creators actually work."
            description="Not a chatbot with a text box. A small set of tools with the right choices already in front of you."
          />
          <View style={styles.grid}>
            {FEATURES.map((feature) => (
              <View key={feature.id} style={[styles.capability, { width: isDesktop ? threeUp : isTablet ? twoUp : '100%' }]}>
                <View style={styles.capabilityIcon}>
                  <Icon name={feature.icon} size={18} color={colors.accent} />
                </View>
                <AppText variant="h4">{feature.title}</AppText>
                <AppText variant="small" tone="secondary">
                  {feature.description}
                </AppText>
              </View>
            ))}
          </View>
        </Section>

        <View style={styles.band}>
          <Section>
            <SectionHeading
              eyebrow="Three steps"
              title="From idea to posted."
              description="The whole loop fits on one screen — even on a 360 px phone."
            />
            <View style={[styles.steps, isDesktop && styles.stepsDesktop]}>
              {steps.map((step) => (
                <View key={step.number} style={styles.step}>
                  <AppText style={styles.stepNumber}>{step.number}</AppText>
                  <View style={styles.stepCopy}>
                    <AppText variant="h4">{step.title}</AppText>
                    <AppText variant="small" tone="secondary">
                      {step.description}
                    </AppText>
                  </View>
                </View>
              ))}
            </View>
          </Section>
        </View>

        <Section>
          <SectionHeading
            eyebrow="Pricing preview"
            title="Start free. Upgrade when posting pays."
            description="One plan for one creator. No annual lock-in, no hidden generation caps."
            action={
              <PrimaryButton
                label="Compare all plans"
                href="/pricing"
                variant="ghost"
                size="sm"
                iconRight="arrow-forward"
              />
            }
          />
          <View style={styles.planList}>
            {previewPlans.map((plan) => (
              <Link key={plan.id} href="/pricing" asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`${plan.name} plan, ₹${plan.price} per month. See plans`}
                  style={StyleSheet.flatten([styles.planRow, plan.highlighted && styles.planRowHighlighted])}
                >
                  <View style={styles.planCopy}>
                    <View style={styles.planNameRow}>
                      <AppText variant="h4">{plan.name}</AppText>
                      {plan.highlighted ? (
                        <View style={styles.planPill}>
                          <AppText variant="micro" style={{ color: colors.accentText }}>
                            Most popular
                          </AppText>
                        </View>
                      ) : null}
                    </View>
                    <AppText variant="small" tone="tertiary">
                      {plan.tagline} · {plan.generations}
                    </AppText>
                  </View>
                  <View style={styles.planPrice}>
                    <AppText style={styles.planPriceText}>
                      ₹{plan.price.toLocaleString('en-IN')}
                    </AppText>
                    <AppText variant="micro" tone="tertiary">
                      /month
                    </AppText>
                  </View>
                  <Icon name="chevron-forward" size={16} color={colors.textTertiary} />
                </Pressable>
              </Link>
            ))}
          </View>
          <AppText variant="micro" tone="tertiary" style={styles.planNote}>
            Prices in INR. Checkout is not connected in Stage 1 — nothing can be charged.
          </AppText>
        </Section>

        <Section>
          <View style={styles.ctaBand}>
            <LinearGradient
              colors={['rgba(139, 92, 246, 0.22)', 'rgba(99, 102, 241, 0.07)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.ctaGlow}
            />
            <View style={styles.ctaCopy}>
              <AppText variant="eyebrow" tone="accent">
                Your next post
              </AppText>
              <AppText variant="h1" style={styles.ctaTitle}>
                It is already in your head.{'\n'}Let&apos;s get it written.
              </AppText>
              <AppText variant="body" tone="secondary">
                Open the studio, pick a tool and set the brief. The Free plan needs no card.
              </AppText>
            </View>
            <View style={[styles.ctaAction, !isDesktop && styles.ctaActionPhone]}>
              <PrimaryButton
                label="Open Creator Studio"
                href="/dashboard"
                size="lg"
                iconRight="arrow-forward"
                fullWidth={!isDesktop}
              />
              <AppText variant="micro" tone="tertiary" style={styles.ctaFine}>
                Interface preview · AI generation in Stage 2
              </AppText>
            </View>
          </View>
        </Section>

        <View style={styles.footer}>
          <Section style={{ paddingVertical: isDesktop ? 56 : 40 }}>
            <View style={styles.footerTop}>
              <View style={styles.footerBrand}>
                <Logo size={32} />
                <AppText variant="small" tone="secondary" style={styles.footerAbout}>
                  A small studio for captions, hashtags, scripts and local ads — built for creators
                  who post from a phone.
                </AppText>
                <View style={styles.footerBadge}>
                  <View style={styles.footerDot} />
                  <AppText variant="micro" tone="tertiary">
                    Built for creators in India
                  </AppText>
                </View>
              </View>

              <View style={styles.footerColumn}>
                <AppText variant="micro" tone="tertiary" style={styles.footerHeading}>
                  Studio
                </AppText>
                <FooterLink label="Dashboard" href="/dashboard" />
                <FooterLink label="Content calendar" href="/calendar" />
                <FooterLink label="Pricing" href="/pricing" />
                <FooterLink label="Profile & settings" href="/profile" />
              </View>

              <View style={styles.footerColumn}>
                <AppText variant="micro" tone="tertiary" style={styles.footerHeading}>
                  Tools
                </AppText>
                {TOOLS.map((tool) => (
                  <FooterLink key={tool.id} label={tool.shortTitle} href={tool.href} />
                ))}
              </View>
            </View>

            <View style={styles.footerBottom}>
              <AppText variant="micro" tone="tertiary">
                © {new Date().getFullYear()} Creator Studio AI
              </AppText>
              <AppText variant="micro" tone="tertiary">
                Portrait: luongdejavu / Pixabay
              </AppText>
              <AppText variant="micro" tone="tertiary">
                Create smarter. Grow faster.
              </AppText>
            </View>
          </Section>
        </View>
      </ScrollView>
    </View>
  );
}

function Section({
  children,
  style,
  onLayout,
  tight = false,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onLayout?: (event: LayoutChangeEvent) => void;
  tight?: boolean;
}) {
  const { gutter, isDesktop } = useBreakpoint();
  return (
    <View
      onLayout={onLayout}
      style={[
        styles.section,
        {
          maxWidth: layout.maxWidth,
          paddingHorizontal: gutter,
          paddingVertical: tight ? spacing.xl : isDesktop ? 80 : 52,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  const { isDesktop } = useBreakpoint();
  return (
    <View style={[styles.sectionHeading, isDesktop && styles.sectionHeadingDesktop]}>
      <View style={styles.sectionHeadingCopy}>
        <AppText variant="eyebrow" tone="accent">
          {eyebrow}
        </AppText>
        <AppText
          variant="h2"
          style={{ fontSize: isDesktop ? 34 : 26, lineHeight: isDesktop ? 42 : 34 }}
        >
          {title}
        </AppText>
        <AppText variant="body" tone="secondary" style={styles.sectionDescription}>
          {description}
        </AppText>
      </View>
      {action ? <View style={styles.sectionAction}>{action}</View> : null}
    </View>
  );
}

function TrustItem({ icon, label }: { icon: 'checkmark'; label: string }) {
  return (
    <View style={styles.trustItem}>
      <Icon name={icon} size={12} color={colors.success} />
      <AppText variant="micro" tone="tertiary">
        {label}
      </AppText>
    </View>
  );
}

function FooterLink({ label, href }: { label: string; href: Href }) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" style={styles.footerLink}>
        <AppText variant="small" tone="secondary">
          {label}
        </AppText>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
  },
  hero: {
    width: '100%',
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    position: 'relative',
  },
  heroGlow: {
    position: 'absolute',
    top: -160,
    left: -100,
    right: -100,
    height: 600,
  },
  heroRule: {
    position: 'absolute',
    top: '38%',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: colors.grid,
  },
  section: {
    width: '100%',
    alignSelf: 'center',
  },
  heroRow: {
    gap: spacing.xxxl,
  },
  heroRowDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.mega,
  },
  heroCopy: {
    flex: 1.08,
    gap: spacing.xl,
    minWidth: 0,
  },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'rgba(20, 20, 36, 0.8)',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  headline: {
    gap: 0,
  },
  heroBody: {
    maxWidth: 520,
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  heroActionsPhone: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: spacing.sm,
  },
  trustRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.lg,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  heroVisual: {
    width: '100%',
  },
  heroVisualDesktop: {
    flex: 0.92,
    alignItems: 'flex-end',
  },
  statsCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 1,
    backgroundColor: colors.border,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statCell: {
    backgroundColor: colors.bg,
    flexGrow: 1,
    minWidth: 0,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    gap: spacing.xs,
  },
  statNumber: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 36,
    color: colors.text,
    letterSpacing: -0.8,
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    maxWidth: 180,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    marginTop: spacing.xxl,
  },
  sectionHeading: {
    gap: spacing.xl,
  },
  sectionHeadingDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.xxl,
  },
  sectionHeadingCopy: {
    gap: spacing.sm,
    flex: 1,
    maxWidth: 660,
  },
  sectionDescription: {
    marginTop: spacing.xs,
    maxWidth: 560,
  },
  sectionAction: {
    paddingBottom: spacing.xs,
  },
  band: {
    width: '100%',
    backgroundColor: 'rgba(20, 20, 36, 0.55)',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  split: {
    gap: spacing.xxxl,
  },
  splitDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.mega,
  },
  photoFrame: {
    minWidth: 0,
    width: '100%',
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderStrong,
    position: 'relative',
    height: 460,
    backgroundColor: colors.surface,
  },
  photoFrameDesktop: {
    flex: 0.85,
    width: 'auto',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
  },
  photoMeta: {
    position: 'absolute',
    left: spacing.lg,
    bottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: 'rgba(11, 11, 20, 0.72)',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  splitCopy: {
    gap: spacing.lg,
    minWidth: 0,
  },
  splitCopyDesktop: {
    flex: 1,
  },
  splitTitle: {
    letterSpacing: -1,
  },
  splitBody: {
    maxWidth: 520,
  },
  pointList: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  pointIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentBorder,
  },
  pointText: {
    flex: 1,
  },
  capability: {
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.xl,
  },
  capabilityIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  steps: {
    marginTop: spacing.xxl,
    gap: spacing.xl,
  },
  stepsDesktop: {
    flexDirection: 'row',
    gap: spacing.xxxl,
  },
  step: {
    flex: 1,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.accentBorder,
    paddingTop: spacing.xl,
  },
  stepNumber: {
    fontFamily: fonts.display,
    fontSize: 15,
    lineHeight: 20,
    color: colors.accentText,
    letterSpacing: 1.2,
  },
  stepCopy: {
    gap: spacing.xs,
  },
  planList: {
    marginTop: spacing.xxl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 78,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  planRowHighlighted: {
    backgroundColor: 'rgba(139, 92, 246, 0.07)',
    borderLeftWidth: 2,
    borderLeftColor: colors.accent,
    paddingLeft: spacing.md,
  },
  planCopy: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  planNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  planPill: {
    borderWidth: 1,
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  planPrice: {
    alignItems: 'flex-end',
    minWidth: 68,
  },
  planPriceText: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 26,
    color: colors.text,
    letterSpacing: -0.4,
    fontVariant: ['tabular-nums'],
  },
  planNote: {
    marginTop: spacing.md,
  },
  ctaBand: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    backgroundColor: colors.surface,
    padding: spacing.xxxl,
    gap: spacing.xxl,
    overflow: 'hidden',
    position: 'relative',
  },
  ctaGlow: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 420,
    height: 320,
    borderRadius: 210,
  },
  ctaCopy: {
    gap: spacing.md,
    maxWidth: 600,
  },
  ctaTitle: {
    letterSpacing: -1,
  },
  ctaAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    flexWrap: 'wrap',
  },
  ctaActionPhone: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  ctaFine: {
    flexShrink: 1,
  },
  footer: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  footerTop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xxxl,
  },
  footerBrand: {
    flexGrow: 1,
    flexBasis: 260,
    maxWidth: 380,
    gap: spacing.lg,
  },
  footerAbout: {
    maxWidth: 320,
  },
  footerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  footerDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  footerColumn: {
    flexGrow: 1,
    flexBasis: 140,
    gap: 2,
  },
  footerHeading: {
    marginBottom: spacing.sm,
    letterSpacing: 1.2,
  },
  footerLink: {
    minHeight: 40,
    justifyContent: 'center',
  },
  footerBottom: {
    marginTop: spacing.xxxl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
});
