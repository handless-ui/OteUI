import type { App } from "vue";

import { OteSwitch } from "./switch";
import type {
    OteSwitchProps,
    OteSwitchEmits,
    OteSwitchComponent,
} from "./switch";
import { OteRadioGroup, OteRadio } from "./radio";
import type {
    OteRadioGroupProps,
    OteRadioGroupEmits,
    OteRadioGroupComponent,
    OteRadioProps,
    OteRadioComponent,
} from "./radio";
import { OteCheckGroup, OteCheck } from "./check";
import type {
    OteCheckGroupProps,
    OteCheckGroupEmits,
    OteCheckGroupComponent,
    OteCheckProps,
    OteCheckComponent,
} from "./check";

/* ------------------------------------------------------------------ *
 * 组件具名导出（与 src/index.ts 的运行时导出一一对应）
 * ------------------------------------------------------------------ */
export {
    OteSwitch,
    OteRadioGroup,
    OteRadio,
    OteCheckGroup,
    OteCheck,
};

/* ------------------------------------------------------------------ *
 * Props / Emits / 组件类型导出，便于在业务代码中引用或扩展
 * ------------------------------------------------------------------ */
export type {
    OteSwitchProps,
    OteSwitchEmits,
    OteSwitchComponent,
} from "./switch";
export type {
    OteRadioGroupProps,
    OteRadioGroupEmits,
    OteRadioGroupComponent,
    OteRadioProps,
    OteRadioComponent,
} from "./radio";
export type {
    OteCheckGroupProps,
    OteCheckGroupEmits,
    OteCheckGroupComponent,
    OteCheckProps,
    OteCheckComponent,
} from "./check";

/**
 * OteUI 插件类型。
 * 默认导出对象携带 `install`，可通过 `app.use(OteUI)` 全局注册全部组件。
 */
export interface OteUIPlugin {
    install(app: App): void;
}

declare const OteUI: OteUIPlugin;
export default OteUI;

/* ------------------------------------------------------------------ *
 * 全局组件类型声明：在模板中直接使用 `<ote-switch />` 等标签时获得提示
 * ------------------------------------------------------------------ */
declare module "vue" {
    interface GlobalComponents {
        OteSwitch: typeof OteSwitch;
        OteRadioGroup: typeof OteRadioGroup;
        OteRadio: typeof OteRadio;
        OteCheckGroup: typeof OteCheckGroup;
        OteCheck: typeof OteCheck;
    }
}
