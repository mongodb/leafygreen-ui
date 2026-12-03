# @lg-charts/core

## 3.2.0

### Minor Changes

- ada5c1f: Adds an `alignEdgeLabels` prop to continuous `XAxis` types, which aligns the first and last axis labels inward to the chart edges and always shows them, so edge labels are not clipped or hidden. Adds optional `confine` and `position` props to `ChartTooltip`, so consumers can let the tooltip overflow the chart and place it with a `TooltipPositionCallback` (for example, keeping it beside the cursor). Defaults are unchanged.

## 3.1.1

### Patch Changes

- b9548f3: [UXE-1153](https://jira.mongodb.org/browse/UXE-1153): Republish so npm and AWS CodeArtifact serve byte-identical tarballs. No code changes.
- Updated dependencies [b9548f3]
  - @leafygreen-ui/emotion@5.2.1
  - @leafygreen-ui/hooks@9.3.2
  - @leafygreen-ui/icon@14.9.1
  - @leafygreen-ui/icon-button@17.1.6
  - @leafygreen-ui/leafygreen-provider@5.0.5
  - @leafygreen-ui/lib@15.7.1
  - @leafygreen-ui/palette@5.0.3
  - @leafygreen-ui/tokens@4.2.3
  - @leafygreen-ui/typography@22.2.5
  - @lg-charts/chart-card@1.1.6
  - @lg-charts/colors@1.0.8
  - @lg-charts/series-provider@1.0.7

## 3.1.0

### Minor Changes

- d88d308: Adds an optional `customRow` prop to `ChartTooltip` for rendering an additional row (e.g. a total) at the bottom of the tooltip's series list.

## 3.0.0

### Major Changes

- 92c02fe: Fixes existing `ChartTooltip` bug: when unhovering a grouped chart instance with synced tooltips, tooltips continued to render

  #### Breaking Changes

  - Replaced `groupId`/`enableGroupTooltipSync` props on `Chart` component with new `ChartGroupProvider` context provider
  - `ChartGroupProvider` is a pure context provider without any rendered DOM elements (you must provide your own container)
  - Renamed `enableGroupTooltipSync` prop to `enableTooltipSync`

  #### Migration Guide

  ##### Grouped charts

  ```diff
  - import { Chart, ChartTooltip, Line } from '@lg-charts/core';
  + import { Chart, ChartGroupProvider, ChartTooltip, Line } from '@lg-charts/core';

  - <Chart groupId="group1" enableGroupTooltipSync>
  -   <ChartTooltip />
  -   <Line ... />
  - </Chart>
  - <Chart groupId="group1" enableGroupTooltipSync>
  -   <ChartTooltip />
  -   <Line ... />
  - </Chart>

  + <ChartGroupProvider groupId="group1" enableTooltipSync>
  +   <div className="my-charts-container">
  +     <Chart>
  +       <ChartTooltip />
  +       <Line ... />
  +     </Chart>
  +     <Chart>
  +       <ChartTooltip />
  +       <Line ... />
  +     </Chart>
  +   </div>
  + </ChartGroupProvider>
  ```

  ##### Ungrouped charts

  No changes required. `Chart` without a `ChartGroupProvider` container continues to work as before.

## 2.5.2

### Patch Changes

- 1c0c03a: Updates the focus ring token to use the base blue color in light mode. [LG-5847](https://jira.mongodb.org/browse/LG-5847)
- Updated dependencies [1c0c03a]
  - @leafygreen-ui/hooks@9.3.1
  - @leafygreen-ui/icon-button@17.1.5
  - @leafygreen-ui/tokens@4.2.2
  - @leafygreen-ui/typography@22.2.4
  - @lg-charts/chart-card@1.1.5
  - @lg-charts/colors@1.0.7

## 2.5.1

### Patch Changes

- 9a3668d: Fix bug where pinned chart tooltips would disappear on parent component re-renders

## 2.5.0

### Minor Changes

- 956b54c: Small values including zero will show at least a thin bar (1px line minimum) on Bar charts for visibility. Bars with zero values are rendered with 30% opacity to visually differentiate them from bars with small non-zero values.
- 62b46a3: Exposes `splitNumber` props on axis components

## 2.4.2

### Patch Changes

- 651c0bb: Ensure array fields like `labels` in `<XAxis>` are updated as expected in the chart options.
  This update changes the recursive merge function in the EChart options utility to treat arrays as atoms: instead of merging their elements, it now replaces arrays entirely. Previously, arrays were being merged like objects, resulting in arrays becoming plain objects with numeric keys. With this fix, when merging, any existing array field (such as `labels` on `<XAxis>`) is now overwritten by the new array rather than partially merged.

## 2.4.1

### Patch Changes

- c5628dc: Fix the issue of chart tooltips not hiding when the user moves their mouse away from the chart, not through simple mouse movement (e.g., by scrolling away)

## 2.4.0

### Minor Changes

- 980a17f: - Adds `index` extra parameter to `headerFormatter` prop of `ChartTooltip` component, particularly useful to format header of category axes.

### Patch Changes

- cb31ce6: fix: remove unexpected @emotion imports from icon package dependency
- Updated dependencies [43810b4]
- Updated dependencies [ec4fad8]
- Updated dependencies [cb31ce6]
  - @leafygreen-ui/icon@14.7.1
  - @leafygreen-ui/tokens@4.1.0
  - @leafygreen-ui/icon-button@17.1.4
  - @leafygreen-ui/typography@22.2.3
  - @lg-charts/chart-card@1.1.4

## 2.3.1

### Patch Changes

- 9cf3b18: Updates provider peer dependency version string to correctly use `pnpm` `workspace` syntax
- 60ccb1e: Stabilizes tooltip pinning behavior when using React 17 environments when state updates are not automatically batched.
- Updated dependencies [9cf3b18]
  - @lg-charts/series-provider@1.0.6
  - @leafygreen-ui/icon-button@17.1.3
  - @leafygreen-ui/typography@22.2.2
  - @lg-charts/chart-card@1.1.3
  - @lg-charts/colors@1.0.6

## 2.3.0

### Minor Changes

- dca8419: - ChartTooltip:
  - Added `axisPointer` prop supporting 'line', 'shadow', and 'none' options
  - Added `className` prop for custom styling
  - Bug Fix: renders correctly for values like 0 and empty strings by only checking for null or undefined, not all falsy values
  - Bar: `hoverBehavior` prop now accepts 'dim-others' and 'none' options to control hover focus behavior
  - XAxis/YAxis: Introduced a new `category` axis type for discrete/categorical datasets (such as for X axes in bar charts).
    - It uses a dedicated axis type definition and a `labels` prop for specifying category names.
    - Existing continuous axis types (`'log'`, `'time'`, `'value'`) remain unchanged, continuing to support `min`, `max`, and `formatter` for customization.

## 2.2.1

### Patch Changes

- Updated dependencies [92693df]
- Updated dependencies [c6b4d3f]
- Updated dependencies [888a37d]
  - @leafygreen-ui/tokens@4.0.0
  - @leafygreen-ui/emotion@5.1.0
  - @leafygreen-ui/icon@14.6.1
  - @leafygreen-ui/typography@22.2.0
  - @lg-charts/chart-card@1.1.2
  - @lg-charts/colors@1.0.5
  - @leafygreen-ui/hooks@9.2.2
  - @leafygreen-ui/icon-button@17.1.2

## 2.2.0

### Minor Changes

- 91d5f35: Add optional `min` and `max` props to XAxis and YAxis components to allow consumers to set explicit value ranges for chart axes
- 1d67179: Allow charts to use Bar series data in addition to Line series

### Patch Changes

- c8559f3: Widens the range of `@leafygreen-ui/leafygreen-provider` peer dependency to `>=3.2.0`
- 62ddea8: introduce `Series` abstraction as a superclass of `Line` this allows supporting more diverse series
  types such as `Bar` in a follow up PR
- Updated dependencies [f3a8bdc]
- Updated dependencies [c8559f3]
  - @leafygreen-ui/emotion@5.0.4
  - @lg-charts/series-provider@1.0.5
  - @leafygreen-ui/icon-button@17.1.1
  - @leafygreen-ui/typography@22.1.4
  - @lg-charts/chart-card@1.1.1
  - @lg-charts/colors@1.0.5

## 2.1.0

### Minor Changes

- e0c767c: Updates `ChartHeader` component's `title` prop to accept a `React.ReactNode` rather than a `string`

### Patch Changes

- Updated dependencies [e0c767c]
  - @lg-charts/chart-card@1.1.0

## 2.0.4

### Patch Changes

- cee1e79: Interfaces now extend built-in `React.ComponentType` rather than custom `HTMLElementProps` for compatability with React 19
- Updated dependencies [1a5c69f]
- Updated dependencies [aeb3b3f]
- Updated dependencies [3471b94]
- Updated dependencies [6f30c55]
- Updated dependencies [cee1e79]
- Updated dependencies [6f30c55]
  - @leafygreen-ui/icon@14.5.1
  - @leafygreen-ui/icon-button@17.0.6
  - @leafygreen-ui/hooks@9.1.4
  - @leafygreen-ui/lib@15.4.0
  - @leafygreen-ui/typography@22.1.3
  - @lg-charts/chart-card@1.0.6
  - @leafygreen-ui/emotion@5.0.3

## 2.0.3

### Patch Changes

- dc3299b: Adds "exports" field to all packages
  Enables TS downleveling to TS 4.9
- Updated dependencies [a9eb172]
- Updated dependencies [5ef631a]
- Updated dependencies [dc3299b]
  - @leafygreen-ui/lib@15.3.0
  - @leafygreen-ui/icon@14.5.0
  - @lg-charts/chart-card@1.0.5
  - @lg-charts/colors@1.0.4
  - @lg-charts/series-provider@1.0.4
  - @leafygreen-ui/emotion@5.0.2
  - @leafygreen-ui/hooks@9.1.3
  - @leafygreen-ui/icon-button@17.0.5
  - @leafygreen-ui/leafygreen-provider@5.0.4
  - @leafygreen-ui/palette@5.0.2
  - @leafygreen-ui/tokens@3.2.4
  - @leafygreen-ui/typography@22.1.2

## 2.0.2

### Patch Changes

- 172c228: Removes `*.spec.ts` files from tsconfig `exclude` pattern, ensuring that tests are type-checked at build time.
  Also adds missing TS "references" for packages that are imported into test files
- Updated dependencies [e1bc444]
- Updated dependencies [172c228]
- Updated dependencies [172c228]
  - @lg-charts/chart-card@1.0.4
  - @leafygreen-ui/hooks@9.1.2
  - @leafygreen-ui/emotion@5.0.1
  - @leafygreen-ui/icon@14.4.1
  - @leafygreen-ui/icon-button@17.0.4
  - @leafygreen-ui/leafygreen-provider@5.0.3
  - @leafygreen-ui/lib@15.2.1
  - @leafygreen-ui/palette@5.0.1
  - @leafygreen-ui/tokens@3.2.3
  - @leafygreen-ui/typography@22.1.1
  - @lg-charts/colors@1.0.3
  - @lg-charts/series-provider@1.0.3

## 2.0.1

### Patch Changes

- 56c0d3b: - Updates usages of `bold` weight token to `semiBold`.

  Note: This should have no visual impact since the font-face being used was already semi-bold/600px. It just updates the token used to better align with the font-face and Figma component.

- Updated dependencies [56c0d3b]
- Updated dependencies [56c0d3b]
  - @leafygreen-ui/typography@22.1.0
  - @leafygreen-ui/tokens@3.2.0

## 2.0.0

### Major Changes

- 7537bad: Add `enableGroupTooltipSync` prop to `Chart` component to turn on/off tooltip syncing for grouped charts.

  Previously, all charts only synced axis pointers and did not sync tooltips. This was done to prevent longer tooltips from visually colliding with other long tooltips.

  `enableGroupTooltipSync` defaults to `true` and will always sync tooltips. The prop can be explicitly set to `false` to achieve the previous behavior of only syncing axis pointers and not syncing tooltips.

### Minor Changes

- 19992c4: [LG-5341](https://jira.mongodb.org/browse/LG-5341): add exit interaction for closing pinned `ChartTooltip`. Clicking on chart wrapper outside of pinned `ChartTooltip` instance will close the tooltip.

### Patch Changes

- Updated dependencies [b67497a]
  - @leafygreen-ui/lib@15.2.0
  - @lg-charts/chart-card@1.0.3
  - @lg-charts/colors@1.0.2
  - @lg-charts/series-provider@1.0.2
  - @leafygreen-ui/hooks@9.1.1
  - @leafygreen-ui/icon@14.1.0
  - @leafygreen-ui/icon-button@17.0.3
  - @leafygreen-ui/leafygreen-provider@5.0.2
  - @leafygreen-ui/palette@5.0.0
  - @leafygreen-ui/tokens@3.1.2
  - @leafygreen-ui/typography@22.0.1

## 1.4.0

### Minor Changes

- ae6b41d: [LG-5321](https://jira.mongodb.org/browse/LG-5321): add and export `chartWrapperClassName` for customizing `Chart` styling
- ca86113: Allow `null` and `undefined` values in data points
- 2fecbc0: Ability to optionally add icon directly next to title in chart header.

### Patch Changes

- 94eb7e3: Allow consumers to adjust height on Charts
- 0698bd7: [LG-5334](https://jira.mongodb.org/browse/LG-5334): Fixes an issue where the scroll position in `ChartTooltip` would reset when a user moused out of the chart. With this update, the scroll position is now preserved
- Updated dependencies [164b15f]
- Updated dependencies [518ce41]
- Updated dependencies [3bef1e7]
- Updated dependencies [3bef1e7]
- Updated dependencies [164b15f]
- Updated dependencies [1eafbb5]
  - @leafygreen-ui/lib@15.1.0
  - @leafygreen-ui/hooks@9.1.0
  - @leafygreen-ui/typography@22.0.0
  - @leafygreen-ui/icon@14.1.0
  - @lg-charts/chart-card@1.0.2
  - @lg-charts/colors@1.0.1
  - @lg-charts/series-provider@1.0.1
  - @leafygreen-ui/icon-button@17.0.2
  - @leafygreen-ui/leafygreen-provider@5.0.1
  - @leafygreen-ui/palette@5.0.0
  - @leafygreen-ui/tokens@3.1.1

## 1.3.0

### Minor Changes

- 9175cfa: [LG-5299](https://jira.mongodb.org/browse/LG-5299): fix interaction between zoom and tooltip pinning and accurately position tooltip when resizing or scrolling

## 1.2.1

### Patch Changes

- 9de60ce: Updates axis `formatter` prop signature to match echarts.
  ```ts
  {
    formatter?: (value: number, index?: number) => string | string;
  }
  ```
- Updated dependencies [4bd4da3]
- Updated dependencies [caaaeeb]
  - @leafygreen-ui/tokens@3.1.0
  - @leafygreen-ui/icon-button@17.0.1
  - @lg-charts/chart-card@1.0.1
  - @lg-charts/colors@1.0.0
  - @leafygreen-ui/typography@21.0.1

## 1.2.0

### Minor Changes

- 4e7a6b536: [LG-4769](https://jira.mongodb.org/browse/LG-4769): fix label of event marker line bleeding out of canvas
  [LG-5145](https://jira.mongodb.org/browse/LG-5145): add dark mode symbols for event markers

## 1.1.0

### Minor Changes

- 4d350c5fb: [LG-4580](https://jira.mongodb.org/browse/LG-4580): implement tooltip pinning and visibility management

## 1.0.1

### Minor Changes

- 21371bddd: [LG-5091](https://jira.mongodb.org/browse/LG-5091): add `customColors` prop to `SeriesProvider` to enable customizing chart component colors
- 0757cfbfc: Updates Typescript build to TS5.8

### Patch Changes

- 0757cfbfc: Adds `@lg-tools/build` as a dev dependency
- 0757cfbfc: Adds missing `@lg-tools/` devDependencies.
  Updates `build`, `tsc` & `docs` scripts to use `lg-build *` cli
- 0757cfbfc: Updates `types` entry point to `./dist/types`.
  Removes redundant `compilerOptions` from TSConfig
- 0757cfbfc: Updates `main` entry point in package.json to `./dist/umd`
- Updated dependencies [0757cfbfc]
- Updated dependencies [0757cfbfc]
- Updated dependencies [0757cfbfc]
- Updated dependencies [0757cfbfc]
- Updated dependencies [21371bddd]
- Updated dependencies [21371bddd]
- Updated dependencies [0757cfbfc]
- Updated dependencies [0757cfbfc]
  - @leafygreen-ui/leafygreen-provider@5.0.0
  - @lg-charts/series-provider@1.0.0
  - @leafygreen-ui/typography@21.0.0
  - @lg-charts/chart-card@1.0.0
  - @leafygreen-ui/emotion@5.0.0
  - @leafygreen-ui/palette@5.0.0
  - @leafygreen-ui/tokens@3.0.0
  - @leafygreen-ui/hooks@9.0.0
  - @lg-charts/colors@1.0.0
  - @leafygreen-ui/lib@15.0.0

## 0.18.0

### Minor Changes

- 9173c66ff: [LG-5137](https://jira.mongodb.org/browse/LG-5137): refactor option updates and improve memory usage

## 0.17.4

### Patch Changes

- @lg-charts/chart-card@0.2.5
- @leafygreen-ui/typography@20.1.9

## 0.17.3

### Patch Changes

- 30a9d55a9: Renders a vertical line on hover regardless of whether a ChartTooltip is rendered

## 0.17.2

### Patch Changes

- 89924b8b7: [LG-4803](https://jira.mongodb.org/browse/LG-4803): fix exhaustive dependencies issues and refactor echarts options configuration

## 0.17.1

### Patch Changes

- @lg-charts/chart-card@0.2.4
- @leafygreen-ui/leafygreen-provider@4.0.7
- @leafygreen-ui/emotion@4.1.1
- @leafygreen-ui/typography@20.1.8
- @lg-charts/colors@0.2.4
- @lg-charts/series-provider@0.2.2

## 0.17.0

### Minor Changes

- 706a9b32b: Remove `type` of `"category"` from `XAxis` and `YAxis` components

### Patch Changes

- @lg-charts/chart-card@0.2.3

## 0.16.0

### Minor Changes

- 7c7fd9d23: Updates component names with `Chart*` prefix
  - `Grid` &rarr; `ChartGrid`
  - `Header` &rarr; `ChartHeader`
  - `Tooltip` &rarr; `ChartTooltip`
- 8e4acd2a1: Makes various improvements to the `Tooltip` component
  - Adds `headerFormatter` prop to allow formatting of header in Tooltip.
  - Adds `seriesNameFormatter` prop to allow formatting of series names.
  - Updates prop `valueFormatter` to `seriesValueFormatter`, which can now return a `ReactNode` in addition to a string.
  - Makes multiple style improvements.
  - Replaces `sortDirection` and `sortKey` props with `sort` prop that accepts a compare function to be used for custom sorting.

### Patch Changes

- Updated dependencies [f2ed4b037]
  - @leafygreen-ui/emotion@4.1.1
  - @lg-charts/chart-card@0.2.2
  - @lg-charts/colors@0.2.3
  - @leafygreen-ui/palette@4.1.4
  - @leafygreen-ui/tokens@2.12.2
  - @leafygreen-ui/typography@20.1.7

## 0.15.1

### Patch Changes

- Updated dependencies [30b13adec]
- Updated dependencies [78a36d6bb]
  - @leafygreen-ui/lib@14.2.0
  - @leafygreen-ui/emotion@4.1.0
  - @lg-charts/chart-card@0.2.1
  - @leafygreen-ui/leafygreen-provider@4.0.6
  - @lg-charts/colors@0.2.3
  - @leafygreen-ui/palette@4.1.4
  - @leafygreen-ui/tokens@2.12.1
  - @leafygreen-ui/typography@20.1.6
  - @lg-charts/series-provider@0.2.1

## 0.15.0

### Minor Changes

- 7e3909a12: Moves `ChartCard` component into separate package and updates downstream dependencies
- 206278b0f: Updates `Line` component styling of color and visibility based on checked state managed in `SeriesProvider`

### Patch Changes

- Updated dependencies [7e3909a12]
- Updated dependencies [7e3909a12]
- Updated dependencies [206278b0f]
- Updated dependencies [206278b0f]
  - @lg-charts/chart-card@0.2.0
  - @lg-charts/colors@0.2.2
  - @lg-charts/series-provider@0.2.0

## 0.14.1

### Patch Changes

- Updated dependencies [728c2db3c]
  - @lg-charts/colors@0.2.1

## 0.14.0

### Minor Changes

- 97731d4a5: [LG-4981](https://jira.mongodb.org/browse/LG-4981): break out `chartSeriesColors` into `@lg-charts/colors` package

### Patch Changes

- Updated dependencies [b75c9b896]
- Updated dependencies [97731d4a5]
- Updated dependencies [16dda633f]
  - @leafygreen-ui/icon-button@16.0.7
  - @lg-charts/colors@0.2.0
  - @leafygreen-ui/leafygreen-provider@4.0.5
  - @leafygreen-ui/typography@20.1.5

## 0.13.0

### Minor Changes

- 4ab9d6729: - Adds drag functionality to both `Chart` and `ChartCard` components
  - Adds `dragId` prop to `Chart` and `ChartCard` components for indicating that they are meant to be draggable
  - Adds `overlay` and `draggable` states for properly styling draggable `Chart` and `ChartCard` components

### Patch Changes

- Updated dependencies [4b362e136]
  - @leafygreen-ui/tokens@2.12.0
  - @leafygreen-ui/icon-button@16.0.6
  - @leafygreen-ui/typography@20.1.4

## 0.12.5

### Patch Changes

- Updated dependencies [0e4c5099b]
- Updated dependencies [a2fd85b23]
  - @leafygreen-ui/lib@14.1.0
  - @leafygreen-ui/icon@13.2.0
  - @leafygreen-ui/hooks@8.3.6
  - @leafygreen-ui/icon-button@16.0.5
  - @leafygreen-ui/leafygreen-provider@4.0.4
  - @leafygreen-ui/palette@4.1.4
  - @leafygreen-ui/tokens@2.11.5
  - @leafygreen-ui/typography@20.1.3

## 0.12.4

### Patch Changes

- 541e12e75: Updates builds to leverage Rollup tree shaking. (see [`tools/build/config/rollup.config.mjs`](https://github.com/mongodb/leafygreen-ui/blob/main/tools/build/config/rollup.config.mjs))
- Updated dependencies [541e12e75]
  - @leafygreen-ui/emotion@4.0.10
  - @leafygreen-ui/hooks@8.3.5
  - @leafygreen-ui/icon@13.1.3
  - @leafygreen-ui/icon-button@16.0.4
  - @leafygreen-ui/leafygreen-provider@4.0.3
  - @leafygreen-ui/lib@14.0.3
  - @leafygreen-ui/palette@4.1.4
  - @leafygreen-ui/tokens@2.11.4
  - @leafygreen-ui/typography@20.1.2

## 0.12.3

### Patch Changes

- Updated dependencies [4d932fe13]
- Updated dependencies [859e5b45f]
  - @leafygreen-ui/typography@20.1.1
  - @leafygreen-ui/icon-button@16.0.3

## 0.12.2

### Patch Changes

- Updated dependencies [eb108e93b]
  - @leafygreen-ui/typography@20.1.0

## 0.12.1

### Patch Changes

- 19105f5f4: Fixes `Chart` not resizing when container dynamically changes
- 0652ac97e: Removes spinner animation from `Chart` loading state

## 0.12.0

### Minor Changes

- 540017283: Adds a loading state to the `Chart` component

### Patch Changes

- 86cb59d22: - Fixes series emphasis on line hover by de-emphasizing other lines.
  - Cleans up mark base component types internally so position type can be determined by type prop.

## 0.11.1

### Patch Changes

- e1955dd36: Fixes broken patch build
- Updated dependencies [e1955dd36]
  - @leafygreen-ui/emotion@4.0.9
  - @leafygreen-ui/hooks@8.3.4
  - @leafygreen-ui/icon@13.1.2
  - @leafygreen-ui/icon-button@16.0.2
  - @leafygreen-ui/leafygreen-provider@4.0.2
  - @leafygreen-ui/lib@14.0.2
  - @leafygreen-ui/palette@4.1.3
  - @leafygreen-ui/tokens@2.11.3
  - @leafygreen-ui/typography@20.0.2

## 0.11.0

### Minor Changes

- c2bca684a: Cleans up exported types
  - Adds: `ChartCardProps`, `GridProps`, `HeaderProps`, `LineProps`, `ThresholdLineProps`, `SortDirection`, `SortKey`, `SortOrder`, `TooltipProps`, `XAxisType`, `YAxisType`
  - Removes: `ChartOptions`, `SeriesOption`

### Patch Changes

- a1cb248b6: Reverts absolute dimensions to allow for proper resizing

## 0.10.2

### Patch Changes

- 53c67fba6: [LG-4650](https://jira.mongodb.org/browse/LG-4650): migrates from `yarn` to `pnpm`
- Updated dependencies [53c67fba6]
  - @leafygreen-ui/leafygreen-provider@4.0.1
  - @leafygreen-ui/icon-button@16.0.1
  - @leafygreen-ui/typography@20.0.1
  - @leafygreen-ui/palette@4.1.2
  - @leafygreen-ui/tokens@2.11.2
  - @leafygreen-ui/hooks@8.3.3
  - @leafygreen-ui/icon@13.1.1
  - @leafygreen-ui/lib@14.0.1

## 0.10.1

### Patch Changes

- 86ac72bf3: Fixes duplicate tooltip bug in remounted chart groups
- 99484f720: Fixes bug that prevented chart resizing after initial render
- 8d924f633: Ensure canvas is sized to container with correct pixel ratio

## 0.10.0

### Minor Changes

- 287e1ed46: - Adds `EventMarkerPoint`, `EventMarkerLine`, and `ThresholdLine` components
  - Removes animation delay from tooltip to make tooltip more snappy.

### Patch Changes

- Updated dependencies [3dee4332a]
  - @leafygreen-ui/icon@13.1.0

## 0.9.0

### Minor Changes

- Updated dependencies [274d7e1a7]
  - @leafygreen-ui/leafygreen-provider@4.0.0
  - @leafygreen-ui/icon-button@16.0.0
  - @leafygreen-ui/typography@20.0.0
  - @leafygreen-ui/icon@13.0.0
  - @leafygreen-ui/lib@14.0.0
  - @leafygreen-ui/hooks@8.3.2
  - @leafygreen-ui/tokens@2.11.1

## 0.8.3

### Patch Changes

- 54fb23497: - Adds treeshaking of echarts to minimize bundle size.
  - Improves echart initialization logic to better handle race conditions.

## 0.8.2

### Patch Changes

- 6e37cfa6e: Fixes CommonJS imports

## 0.8.1

### Patch Changes

- a151a3534: Prevents large tooltips from being cutoff my `ChartCard`

## 0.8.0

### Minor Changes

- 9f02d734f: Adds ability to enable zoom selection per axis individually.

## 0.7.0

### Minor Changes

- 878cab966: Adds synchronizing of Tooltips across charts

### Patch Changes

- Updated dependencies [ba855c702]
  - @leafygreen-ui/lib@13.8.2

## 0.6.2

### Minor Changes

- 2393c0c13: Adds zooming functionality to `Chart`

### Patch Changes

- Updated dependencies [04bb887c0]

  - @leafygreen-ui/combobox@10.0.0
  - @leafygreen-ui/hooks@8.3.1

- Updated dependencies [117a463f8]
  - @leafygreen-ui/lib@13.8.1

## 0.6.1

### Patch Changes

- Updated dependencies [fbd0a7310]
  - @leafygreen-ui/lib@13.8.0

## 0.6.0

### Minor Changes

- ba5126735: Adds both `Header` and `ChartCard` components.

### Patch Changes

- Updated dependencies [22d5b2d3d]
  - @leafygreen-ui/icon@12.8.0

## 0.5.0

### Minor Changes

- 7cb786c39: Adds `Tooltip` component

## 0.4.0

### Minor Changes

- 728fa7ae6: Replaces `unit` prop of `XAxis` and `YAxis` with `formatter` prop

### Patch Changes

- 50a7c49b2: - Fixes hiding chart elements when components are removed.
  - Fixes adding of duplicate series.

## 0.3.0

### Minor Changes

- df07b6bfc: Adds `XAxis` and `YAxis` components, improves update logic, and improves Storybook.

  - Adds `XAxis` component for adding an x-axis to a chart.
  - Adds `YAxis` component for adding a y-axis to a chart.
  - Improves chart options update logic
    - `lodash.merge` was being used originally, but this didn't work quite as expected. The goal is to merge partial options objects in without overwriting previously set options that are unrelated to the update. This was not how it worked, leading to bugs when updating the same base keys with different options. I.e. when adding splitLine configurations on xAxis in order to add grid lines, then adding more axis specific config in XAxis related to the actual axis, the splitLine would be totally overwritten.
  - Improves @lg-charts/core Storybook, by adding better descriptions and organization.

## 0.2.1

### Patch Changes

- 685e15323: Fixes bad import in Chart component

## 0.2.0

### Minor Changes

- 1be6f6788: Adds core chart components package

  - Adds `Chart` component for overarching chart configuration.
  - Adds `Line` component for adding individual series data to a chart.
  - Adds `Grid` component for configuring grid line on a chart.
