<template>
    <div>
        <h3>
            喜欢吃的水果包括：
        </h3>
        <ote-check-group v-model="vals">
            <ote-check value="apple">
                苹果
            </ote-check>
            <ote-check value="strawberry">
                草莓
            </ote-check>
            <ote-check value="watermelon">
                西瓜
            </ote-check>
        </ote-check-group>
        <div>
            选择的是：{{ vals }}
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { OteCheckGroup, OteCheck } from '../../src/index'

let vals = ref(["apple", "watermelon"])
</script>