// Every `:::` component, registered in one place for both the HTML renderer and the Markdown export.
// GĐ2 adds os-tabs and terminal to COMPONENTS.
import { callout } from './callout.js';
import { figure } from './figure.js';
import { quickcheck } from './quickcheck.js';
import type { ComponentHandler } from './registry.js';
import { widget } from './widget.js';

export { CALLOUT_ALERTS, CALLOUT_TITLES } from './callout.js';
export { installComponents, trimBlank, type ComponentArgs, type ComponentHandler } from './registry.js';
export type { WidgetUse } from './widget.js';

export const COMPONENTS: readonly ComponentHandler[] = [callout, figure, widget, quickcheck];

export const getComponent = (name: string): ComponentHandler | undefined => COMPONENTS.find((c) => c.name === name);
