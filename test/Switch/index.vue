<template>
    <div>
        <h3>
            喜欢吃柚子？
        </h3>
        <ote-switch v-model="val"></ote-switch>
        <div>
            选择的是：{{ val }}
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { OteSwitch } from '../../src/index'

let val = ref(true)
</script>