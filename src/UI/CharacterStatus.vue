<script lang="ts">
import "tailwindcss";
import { defineEmits } from "vue";
import Atributo from "../Model/Atributo";

const emit = defineEmits<{
    setAtributo:[index:number, value:number]
}>()

export default{
    name: "CharacterStatus",
    props:{
        atributos: Array<Atributo>,
    },
    emits:[
        emit
    ]
}
</script>

<template>
    <ul class="">
        <li v-for="(atributo, index) in atributos" :key="index">
            <label :for="'atr'+index.toString()">{{atributo.getNome()}}</label>
            <input type="number" :name="'atr'+index.toString()" :id="'atr'+index.toString()" :value="atributo.getValor()" @change="$emit('setAtributo',index,Number(($event.target as HTMLInputElement).value))">
        </li>
    </ul>
</template>