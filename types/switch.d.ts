import type { DefineComponent } from "vue";
import type { OteBaseProps, OteEmitsMap } from "./common";

/**
 * OteSwitch 开关属性。
 * 对应源码 `src/components/Switch`，底层透传无头内核 `UiSwitch`。
 */
export interface OteSwitchProps extends OteBaseProps {
    /** 开关是否打开，配合 `v-model` 绑定 */
    modelValue?: boolean;
}

/** OteSwitch 事件 */
export interface OteSwitchEmits extends OteEmitsMap {
    /** v-model 更新回调，载荷为最新开关状态 */
    "update:modelValue": (value: boolean) => void;
}

/** OteSwitch 组件类型 */
export type OteSwitchComponent = DefineComponent<OteSwitchProps>;

/** 开关组件 */
export declare const OteSwitch: OteSwitchComponent;
