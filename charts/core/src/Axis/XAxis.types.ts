import { AxisType, ContinuousAxisProps, DiscreteAxisProps } from './Axis.types';

export const XAxisType = AxisType;
type XAxisType = (typeof XAxisType)[keyof typeof XAxisType];

export type XAxisProps =
  | (ContinuousAxisProps & {
      /**
       * Align first and last label with the chart edges, always showing them, and preventing edge labels from being clipped.
       * @default false
       */
      alignEdgeLabels?: boolean;
    })
  | DiscreteAxisProps;
