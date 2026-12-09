import { defineComponent, h } from "vue"
import UiSwitch from "vue-handless-ui/src/Switch"
import "./index.scss"

export let OteSwitch = defineComponent({
    name: "OteSwitch",
    inheritAttrs: false,
    components: {
        UiSwitch
    },
    setup(_, { attrs }) {
        return () => {
            return h(UiSwitch, {
                ...attrs,
                class: ["ote-switch", attrs.class]
            }, {
                default: () => []
            })
        }
    }
})
