# 多选 CheckGroup、Check

## 引入

```js
import { OteCheckGroup, OteCheck } from "oteui"
```

## 语法

先定义变量：

```js
let vals = ref([])
```

然后在页面中使用即可：

```html
<ote-check-group v-model="vals">
    <ote-check value="val1">
        条目一
    </ote-check>
    <ote-check value="val2">
        条目二
    </ote-check>
    <ote-check value="val3">
        条目三
    </ote-check>
</ote-check-group>
```

完整的例子代码你可以访问： [../test/Check](../test/Check) 。