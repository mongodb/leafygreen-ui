import React from 'react';
import { flip } from '@floating-ui/react';
import { render } from '@testing-library/react';

/**
 * JSDOM does not support the popover API, so we polyfill it
 * https://github.com/jsdom/jsdom/issues/3721
 */
import '@oddbird/popover-polyfill';

import { Popover } from './Popover';

jest.mock('@floating-ui/react', () => {
  const actual = jest.requireActual('@floating-ui/react');
  return {
    ...actual,
    flip: jest.fn(actual.flip),
  };
});

const flipMock = flip as jest.MockedFunction<typeof flip>;

describe('packages/popover/shouldFlip', () => {
  beforeEach(() => {
    flipMock.mockClear();
  });

  test('uses the `flip` middleware by default', () => {
    render(
      <Popover active>
        <div>Popover content</div>
      </Popover>,
    );
    expect(flipMock).toHaveBeenCalled();
  });

  test('uses the `flip` middleware when `shouldFlip` is `true`', () => {
    render(
      <Popover active shouldFlip>
        <div>Popover content</div>
      </Popover>,
    );
    expect(flipMock).toHaveBeenCalled();
  });

  test('does not use the `flip` middleware when `shouldFlip` is `false`', () => {
    render(
      <Popover active shouldFlip={false}>
        <div>Popover content</div>
      </Popover>,
    );
    expect(flipMock).not.toHaveBeenCalled();
  });
});
