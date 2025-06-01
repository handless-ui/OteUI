import type { App } from "vue";

declare module 'oteui' {
    let OteRadioGroup: any
    let OteRadio: any
    let OteCheckGroup: any
    let OteCheck: any
    let OteSwitch: any
}

export default class {
    install(app: App): void
}