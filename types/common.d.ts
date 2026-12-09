import type { HTMLAttributes } from "vue";

/**
 * 所有 OteUI 组件共享的基础属性。
 *
 * 组件内部通过 attrs 将未声明的属性透传到根元素，因此这里保留常用的
 * 原生 HTML 属性（class / style / id / title 等），便于在模板上直接使用。
 */
export interface OteBaseProps extends HTMLAttributes {
    /** 是否禁用（透传到根元素） */
    disabled?: boolean;
}

/**
 * 组件事件描述的通用格式：键为事件名，值为接收载荷的函数签名。
 *
 * @example
 * { "update:modelValue": (value: boolean) => void }
 */
export type OteEmitsMap = Record<string, (...args: any[]) => void>;
