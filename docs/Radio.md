# 单选 RadioGroup、Radio

## 引入

```js
import { OteRadioGroup, OteRadio } from "oteui"
```

## 语法

先定义变量：

```js
let vals = ref()
```

然后在页面中使用即可：

```html
<ote-radio-group v-model="vals">
    <ote-radio value="val1">
        条目一
    </ote-radio>
    <ote-radio value="val2">
        条目二
    </ote-radio>
    <ote-radio value="val3">
        条目三
    </ote-radio>
</ote-radio-group>
```

完整的例子代码你可以访问： [../test/Radio](../test/Radio) 。