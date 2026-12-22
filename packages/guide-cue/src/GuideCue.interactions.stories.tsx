import React, { useRef, useState } from 'react';
import { StoryMetaType } from '@lg-tools/storybook-utils';
import { StoryObj } from '@storybook/react';
import { expect, waitFor, within } from '@storybook/test';

import { css } from '@leafygreen-ui/emotion';
import { palette } from '@leafygreen-ui/palette';
import { Body } from '@leafygreen-ui/typography';

import { GuideCue, TooltipAlign, TooltipJustify } from '.';

/** How far the reference element is from the top of the scroll content */
const REFERENCE_OFFSET_TOP = 300;
/** Scroll until the reference element is this close to the top edge of the scroll container */
const REFERENCE_DISTANCE_FROM_TOP_AFTER_SCROLL = 24;

const scrollContainerStyles = css`
  // Fill the viewport (ignoring the Storybook decorator's padding) so that scrolling
  // the reference element to the top of the container also moves it to the top of the viewport,
  // which is the boundary used by top-layer popovers.
  position: fixed;
  inset: 0;
  overflow: auto;
  background-color: ${palette.gray.light3};
`;

const scrollContentStyles = css`
  position: relative;
  height: 300vh;
  padding-top: ${REFERENCE_OFFSET_TOP}px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
`;

const referenceStyles = css`
  padding: 8px 12px;
  background-color: ${palette.white};
  outline: 1px solid ${palette.gray.base};
`;

/**
 * Renders an open, top-aligned, multi-step GuideCue with `shouldFlip={false}` inside a viewport-sized scroll container.
 * The play function scrolls the reference element to the top edge of the viewport,
 * leaving no room for the tooltip above the beacon.
 */
const ScrollableGuideCue = () => {
  const [open, setOpen] = useState(true);
  const referenceRef = useRef<HTMLDivElement>(null);

  return (
    <div className={scrollContainerStyles} data-testid="scroll-container">
      <div className={scrollContentStyles}>
        <div
          ref={referenceRef}
          className={referenceStyles}
          data-testid="reference"
        >
          <Body>Reference element</Body>
        </div>
        <GuideCue
          open={open}
          setOpen={setOpen}
          refEl={referenceRef}
          numberOfSteps={3}
          currentStep={1}
          title="New feature"
          tooltipAlign={TooltipAlign.Top}
          tooltipJustify={TooltipJustify.Middle}
          shouldFlip={false}
        >
          This tooltip stays above its beacon, even when scrolled out of room.
        </GuideCue>
      </div>
    </div>
  );
};

/**
 * Waits for the popover's opening transition (opacity & scale) to finish,
 * so measurements aren't taken mid-transition.
 */
const waitForPopoverToSettle = (popoverElement: HTMLElement) =>
  waitFor(
    () => {
      const { opacity, transform } = getComputedStyle(popoverElement);
      expect(opacity).toBe('1');
      expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(transform);
    },
    { timeout: 2000 },
  );

const meta: StoryMetaType<typeof GuideCue> = {
  title: 'Composition/Overlays/GuideCue/Interactions',
  component: GuideCue,
  parameters: {
    default: null,
    chromatic: {
      // allow the tooltip open transition and floating-ui's autoUpdate to settle
      delay: 1000,
    },
  },
};
export default meta;

export const ShouldFlipFalseKeepsPlacement: StoryObj<typeof GuideCue> = {
  render: () => <ScrollableGuideCue />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const scrollContainer = canvas.getByTestId('scroll-container');
    const reference = canvas.getByTestId('reference');
    const tooltip = await canvas.findByRole('dialog');

    /** Distance between the bottom of the tooltip and the top of the reference (positive when the tooltip is above) */
    const getGapAbove = () =>
      reference.getBoundingClientRect().top -
      tooltip.getBoundingClientRect().bottom;

    // The tooltip is rendered inside a top-layer popover element
    const tooltipPopover = tooltip.closest<HTMLElement>('[popover]');
    expect(tooltipPopover).not.toBeNull();
    await waitForPopoverToSettle(tooltipPopover!);

    // Before scrolling there is room above the beacon, so the tooltip renders on top
    const initialGap = getGapAbove();
    expect(initialGap).toBeGreaterThan(0);

    scrollContainer.scrollTo({
      top: REFERENCE_OFFSET_TOP - REFERENCE_DISTANCE_FROM_TOP_AFTER_SCROLL,
    });

    // Wait for the reference to reach the top of the viewport
    await waitFor(() => {
      expect(
        Math.abs(
          reference.getBoundingClientRect().top -
            REFERENCE_DISTANCE_FROM_TOP_AFTER_SCROLL,
        ),
      ).toBeLessThanOrEqual(1);
    });

    // The tooltip follows the reference, keeping its `top` placement instead of flipping below the beacon
    await waitFor(() => {
      expect(Math.abs(getGapAbove() - initialGap)).toBeLessThanOrEqual(1);
    });
  },
};
