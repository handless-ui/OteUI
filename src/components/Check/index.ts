import { defineComponent, h, renderSlot } from "vue"
import UiCheckGroup from "vue-handless-ui/src/CheckGroup"
import UiCheck from "vue-handless-ui/src/Check"
import "./index.scss"

export let OteCheckGroup = defineComponent({
    name: "OteCheckGroup",
    inheritAttrs: false,
    components: {
        UiCheckGroup
    },
    setup(_, { slots, attrs }) {
        return () => {
            return h(UiCheckGroup, {
                ...attrs,
                class: ["ote-check-group", attrs.class]
            }, {
                default: () => [renderSlot(slots, "default", {})]
            })
        }
    }
})

export let OteCheck = defineComponent({
    name: "OteCheck",
    inheritAttrs: false,
    components: {
        UiCheck
    },
    setup(_, { slots, attrs }) {
        return () => {
            return h(UiCheck, {
                ...attrs,
                class: ["ote-check", attrs.class]
            }, {
                default: () => [h("span", {
                    class: "ote-check-icon"
                }, []), renderSlot(slots, "default", {})]
            })
        }
    }
})
