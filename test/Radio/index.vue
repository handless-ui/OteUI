<template>
    <div>
        <h3>
            最喜欢吃的水果：
        </h3>
        <ote-radio-group v-model="vals">
            <ote-radio value="apple">
                苹果
            </ote-radio>
            <ote-radio value="strawberry">
                草莓
            </ote-radio>
            <ote-radio value="watermelon">
                西瓜
            </ote-radio>
        </ote-radio-group>
        <div>
            选择的是：{{ vals }}
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { OteRadioGroup, OteRadio } from '../../src/index'

let vals = ref("apple")
</script>