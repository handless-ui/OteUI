import type { DefineComponent } from "vue";
import type { OteBaseProps, OteEmitsMap } from "./common";

/**
 * OteRadioGroup 单选组属性。
 * 对应源码 `src/components/Radio`，底层透传无头内核 `UiRadioGroup`。
 */
export interface OteRadioGroupProps extends OteBaseProps {
    /** 当前选中项的值，配合 `v-model` 绑定 */
    modelValue?: string;
}

/** OteRadioGroup 事件 */
export interface OteRadioGroupEmits extends OteEmitsMap {
    /** v-model 更新回调，载荷为最新选中项的值 */
    "update:modelValue": (value: string) => void;
}

/** OteRadioGroup 组件类型 */
export type OteRadioGroupComponent = DefineComponent<OteRadioGroupProps>;

/** 单选组容器，需与 `OteRadio` 配合使用 */
export declare const OteRadioGroup: OteRadioGroupComponent;

/**
 * OteRadio 单选项属性。
 * 选中状态由所在的 `OteRadioGroup` 统一管理，自身不维护 v-model。
 */
export interface OteRadioProps extends OteBaseProps {
    /** 单选项唯一值，需与同组内其他项区分 */
    value?: string;
}

/** OteRadio 组件类型 */
export type OteRadioComponent = DefineComponent<OteRadioProps>;

/** 单选项，放置在 `OteRadioGroup` 内 */
export declare const OteRadio: OteRadioComponent;
