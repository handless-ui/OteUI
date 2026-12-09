import type { DefineComponent } from "vue";
import type { OteBaseProps, OteEmitsMap } from "./common";

/**
 * OteCheckGroup 多选组属性。
 * 对应源码 `src/components/Check`，底层透传无头内核 `UiCheckGroup`。
 */
export interface OteCheckGroupProps extends OteBaseProps {
    /** 已选中的值集合，配合 `v-model` 绑定 */
    modelValue?: string[];
}

/** OteCheckGroup 事件 */
export interface OteCheckGroupEmits extends OteEmitsMap {
    /** v-model 更新回调，载荷为最新选中值数组（新数组引用） */
    "update:modelValue": (value: string[]) => void;
}

/** OteCheckGroup 组件类型 */
export type OteCheckGroupComponent = DefineComponent<OteCheckGroupProps>;

/** 多选组容器，需与 `OteCheck` 配合使用 */
export declare const OteCheckGroup: OteCheckGroupComponent;

/**
 * OteCheck 多选项属性。
 * 选中状态由所在的 `OteCheckGroup` 统一管理，自身不维护 v-model。
 */
export interface OteCheckProps extends OteBaseProps {
    /** 多选项唯一值，需与同组内其他项区分 */
    value?: string;
}

/** OteCheck 组件类型 */
export type OteCheckComponent = DefineComponent<OteCheckProps>;

/** 多选项，放置在 `OteCheckGroup` 内 */
export declare const OteCheck: OteCheckComponent;
