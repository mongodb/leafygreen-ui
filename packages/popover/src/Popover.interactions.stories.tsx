import React, { useRef } from 'react';
import { StoryMetaType } from '@lg-tools/storybook-utils';
import { StoryObj } from '@storybook/react';
import { expect, waitFor, within } from '@storybook/test';

import { css } from '@leafygreen-ui/emotion';
import { palette } from '@leafygreen-ui/palette';
import { spacing } from '@leafygreen-ui/tokens';

import { Align, DismissMode, Justify, Popover, RenderMode } from './Popover';

/** How far the reference element is from the top of the scroll content */
const REFERENCE_OFFSET_TOP = 300;
/** Scroll until the reference element is this close to the top edge of the scroll container */
const REFERENCE_DISTANCE_FROM_TOP_AFTER_SCROLL = 16;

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
  padding: ${spacing[200]}px ${spacing[300]}px;
  background-color: ${palette.white};
  outline: 1px solid ${palette.gray.base};
`;

const popoverStyles = css`
  padding: ${spacing[300]}px;
  background-color: ${palette.white};
  border: 1px solid ${palette.gray.light1};
`;

interface ScrollablePopoverProps {
  shouldFlip: boolean;
}

const ScrollablePopover = ({ shouldFlip }: ScrollablePopoverProps) => {
  const referenceRef = useRef<HTMLDivElement>(null);

  return (
    <div className={scrollContainerStyles} data-testid="scroll-container">
      <div className={scrollContentStyles}>
        <div
          ref={referenceRef}
          className={referenceStyles}
          data-testid="reference"
        >
          Reference element
        </div>
        <Popover
          active
          align={Align.Top}
          justify={Justify.Middle}
          refEl={referenceRef}
          renderMode={RenderMode.TopLayer}
          dismissMode={DismissMode.Manual}
          shouldFlip={shouldFlip}
          data-testid="popover"
        >
          <div className={popoverStyles}>
            Popover content (<code>shouldFlip={String(shouldFlip)}</code>)
          </div>
        </Popover>
      </div>
    </div>
  );
};

/** Distance between the bottom of the popover and the top of the reference (positive when the popover is above) */
const getGapAbove = (popover: HTMLElement, reference: HTMLElement) =>
  reference.getBoundingClientRect().top -
  popover.getBoundingClientRect().bottom;

/** Distance between the bottom of the reference and the top of the popover (positive when the popover is below) */
const getGapBelow = (popover: HTMLElement, reference: HTMLElement) =>
  popover.getBoundingClientRect().top -
  reference.getBoundingClientRect().bottom;

const expectToBeCloseTo = (actual: number, expected: number) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(1);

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

const scrollReferenceToTop = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement);
  const scrollContainer = canvas.getByTestId('scroll-container');
  const popover = await canvas.findByTestId('popover');
  const reference = canvas.getByTestId('reference');

  await waitForPopoverToSettle(popover);
  const initialHeight = popover.getBoundingClientRect().height;

  // Before scrolling there is room above the reference, so the popover renders on top
  await waitFor(() => {
    expectToBeCloseTo(getGapAbove(popover, reference), spacing[100]);
  });

  scrollContainer.scrollTo({
    top: REFERENCE_OFFSET_TOP - REFERENCE_DISTANCE_FROM_TOP_AFTER_SCROLL,
  });

  // Wait for the reference to reach the top of the viewport
  await waitFor(() => {
    expectToBeCloseTo(
      reference.getBoundingClientRect().top,
      REFERENCE_DISTANCE_FROM_TOP_AFTER_SCROLL,
    );
  });

  return { popover, reference, initialHeight };
};

const meta: StoryMetaType<typeof Popover> = {
  title: 'Composition/Overlays/Popover/Interactions',
  component: Popover,
  tags: ['!autodocs'],
  parameters: {
    default: null,
    chromatic: {
      // allow floating-ui's autoUpdate to settle after scrolling
      delay: 300,
    },
  },
};
export default meta;

export const ShouldFlipTrueFlipsWhenOutOfSpace: StoryObj<typeof Popover> = {
  render: () => <ScrollablePopover shouldFlip={true} />,
  play: async ({ canvasElement }) => {
    const { popover, reference } = await scrollReferenceToTop(canvasElement);

    // There is no longer room above the reference, so the popover flips below it
    await waitFor(() => {
      expectToBeCloseTo(getGapBelow(popover, reference), spacing[100]);
    });
  },
};

export const ShouldFlipFalseKeepsPlacement: StoryObj<typeof Popover> = {
  render: () => <ScrollablePopover shouldFlip={false} />,
  play: async ({ canvasElement }) => {
    const { popover, reference, initialHeight } = await scrollReferenceToTop(
      canvasElement,
    );

    // The popover keeps its `top` placement and its size even though it no longer fits
    await waitFor(() => {
      expectToBeCloseTo(getGapAbove(popover, reference), spacing[100]);
      expectToBeCloseTo(popover.getBoundingClientRect().height, initialHeight);
    });
  },
};
