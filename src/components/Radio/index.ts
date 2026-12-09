import { defineComponent, h, renderSlot } from "vue"
import UiRadioGroup from "vue-handless-ui/src/RadioGroup"
import UiRadio from "vue-handless-ui/src/Radio"
import "./index.scss"

/* 显式转发 attrs（modelValue / update:modelValue / value / class ...），
   不再依赖 Vue 的 fallthrough：后者在 mounted 时还拿不到 modelValue，
   会导致 Group 的初始值首屏不生效。 */
export let OteRadioGroup = defineComponent({
    name: "OteRadioGroup",
    inheritAttrs: false,
    components: {
        UiRadioGroup
    },
    setup(_, { slots, attrs }) {
        return () => {
            return h(UiRadioGroup, {
                ...attrs,
                class: ["ote-radio-group", attrs.class]
            }, {
                default: () => [renderSlot(slots, "default", {})]
            })
        }
    }
})

export let OteRadio = defineComponent({
    name: "OteRadio",
    inheritAttrs: false,
    components: {
        UiRadio
    },
    setup(_, { slots, attrs }) {
        return () => {
            return h(UiRadio, {
                ...attrs,
                class: ["ote-radio", attrs.class]
            }, {
                default: () => [h("span", {
                    class: "ote-radio-icon"
                }, []), renderSlot(slots, "default", {})]
            })
        }
    }
})
