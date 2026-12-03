import React, { PropsWithChildren } from 'react';
import { render } from '@testing-library/react';

import { ChartInstance } from '../Chart/hooks/useChart.types';
import { ChartContext } from '../ChartContext/ChartContext';
import { updateOptions } from '../Echart/utils';

import { XAxis } from './XAxis';
import { XAxisProps } from './XAxis.types';

const createMockChartInstance = (
  overrides: Partial<ChartInstance> = {},
): ChartInstance => ({
  id: 'test-chart',
  ref: jest.fn(),
  state: undefined,
  isChartHovered: false,
  setTooltipMounted: jest.fn(),
  tooltipPinned: false,
  _getEChartsInstance: jest.fn(),
  _getOptions: jest.fn(),
  addSeries: jest.fn(),
  addToGroup: jest.fn(),
  enableZoom: jest.fn(),
  error: null,
  hideTooltip: jest.fn(),
  off: jest.fn(),
  on: jest.fn(),
  ready: true,
  removeFromGroup: jest.fn(),
  removeSeries: jest.fn(),
  resize: jest.fn(),
  setupZoomSelect: jest.fn(),
  showTooltip: jest.fn(),
  updateOptions: jest.fn(),
  ...overrides,
});

const createWrapper = (chartInstance: ChartInstance) => {
  const Wrapper = ({ children }: PropsWithChildren<{}>) => (
    <ChartContext.Provider value={{ chart: chartInstance }}>
      {children}
    </ChartContext.Provider>
  );
  Wrapper.displayName = 'ChartContextWrapper';
  return Wrapper;
};

const getMergedAxisLabelOptions = (mockChart: ChartInstance) =>
  (mockChart.updateOptions as jest.Mock).mock.calls.reduce(
    (merged, [options]) => updateOptions(merged, options),
    {},
  ).xAxis.axisLabel;

const getAxisLabelOptions = (mockChart: ChartInstance) =>
  (mockChart.updateOptions as jest.Mock).mock.calls[0][0].xAxis.axisLabel;

describe('@lg-charts/core/XAxis', () => {
  test('centers every label and keeps the axis type edge label defaults', () => {
    const timeChart = createMockChartInstance();
    const valueChart = createMockChartInstance();

    render(<XAxis type="time" />, { wrapper: createWrapper(timeChart) });
    render(<XAxis type="value" />, { wrapper: createWrapper(valueChart) });

    expect(getAxisLabelOptions(timeChart)).toMatchObject({
      align: 'center',
      alignMinLabel: undefined,
      alignMaxLabel: undefined,
      showMinLabel: false,
      showMaxLabel: false,
    });
    expect(getAxisLabelOptions(valueChart)).toMatchObject({
      align: 'center',
      alignMinLabel: undefined,
      alignMaxLabel: undefined,
      showMinLabel: undefined,
      showMaxLabel: undefined,
    });
  });

  test('aligns and always shows the edge labels when alignEdgeLabels is set', () => {
    const mockChart = createMockChartInstance();

    render(<XAxis type="time" alignEdgeLabels />, {
      wrapper: createWrapper(mockChart),
    });

    expect(getAxisLabelOptions(mockChart)).toMatchObject({
      align: 'center',
      alignMinLabel: 'left',
      alignMaxLabel: 'right',
      showMinLabel: true,
      showMaxLabel: true,
    });
  });

  test('restores default edge labels when alignEdgeLabels is turned off', () => {
    const mockChart = createMockChartInstance();
    const wrapper = createWrapper(mockChart);

    const { rerender } = render(<XAxis type="time" alignEdgeLabels />, {
      wrapper,
    });
    rerender(<XAxis type="time" />);

    expect(getMergedAxisLabelOptions(mockChart)).toMatchObject({
      align: 'center',
      alignMinLabel: undefined,
      alignMaxLabel: undefined,
      showMinLabel: false,
      showMaxLabel: false,
    });
  });

  test('ignores alignEdgeLabels on category axes', () => {
    const mockChart = createMockChartInstance();
    const categoryProps = {
      type: 'category',
      alignEdgeLabels: true,
    } as XAxisProps;

    render(<XAxis {...categoryProps} />, {
      wrapper: createWrapper(mockChart),
    });

    expect(getAxisLabelOptions(mockChart)).toMatchObject({
      alignMinLabel: undefined,
      alignMaxLabel: undefined,
      showMinLabel: undefined,
      showMaxLabel: undefined,
    });
  });
});
