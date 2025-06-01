import { defineComponent, h } from "vue"
import UiSwitch from "vue-handless-ui/src/Switch"
import "./index.scss"

export let OteSwitch = defineComponent({
    name: "OteSwitch",
    components: {
        UiSwitch
    },
    setup() {
        return () => {
            return h(UiSwitch, {
                class: "ote-switch"
            }, {
                default: () => []
            })
        }
    }
})