<script setup lang="ts">
import { ref } from "vue";
import CharacterStatus from "./UI/CharacterStatus.vue";
import CharacterExpertises from "./UI/CharacterExpertises.vue";
//import { invoke } from "@tauri-apps/api/core";
import Atributo from "./Model/Atributo";

//const greetMsg = ref("");
//const name = ref("");

const atributos = ref<Atributo[]>([
  new Atributo("Força",0),
  new Atributo("Destreza",0),
  new Atributo("Constituição",0),
  new Atributo("Inteligencia",0),
  new Atributo("Sabedoria",0),
  new Atributo("Carisma",0)
])

const Nivel = ref(1)

function getAtributos(){
  return atributos.value
}

function updateAtributos(index:number, value:number){
  atributos.value[index].setValor(value)
  console.log(`${index} , ${value}`)
}

function NivelChange(event: Event){
  const target = event.target as HTMLInputElement
  
  
  if(Number(target.value) < 1 || target.value === undefined || target.value === null || target.value === ""){
    Nivel.value = 1
    return
  }else if(Number(target.value) > 20){
    Nivel.value = 20
    return
  }

  
  Nivel.value = Number(target.value)
  console.log("Entrou " + target.value)
}
/*
async function greet() {
  // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  greetMsg.value = await invoke("greet", { name: name.value });
}*/
</script>

<template>
  <header class="flex justify-between m-6">
      <input type="text" name="Nome" id="Nome" placeholder="Nome do Pesonagem">
        <div>
            <input class="w-lg" type="text" name="Classe" id="Classe" placeholder="Classe">
            <div>
                <input type="text" name="Raca" id="Raca" placeholder="Raça">
                <input type="text" name="Origem" id="Origem" placeholder="Origem">
            </div>
        </div>
        <div class="flex flex-col">
            <input type="text" name="Jogador" id="Jogador" placeholder="Jogador(a)">
            <input type="text" name="Divindade" id="Divandade" placeholder="Divindade">
        </div>
        <input type="number" name="Nivel" id="Nivel" v-model.number="Nivel" @change="NivelChange($event)">
  </header>


  <main class="container">
    <CharacterStatus :atributos="getAtributos()" @set-atributo="(index:number,value:number)=>(updateAtributos(index,value))"/>
    <div>
      <p>pontos de vida</p>
      <input type="number" name="VidaMax" id="VidaMax">
      <label for="VidaAtl">Vida Atual</label>
      <input type="number" name="VidaAtl" id="VidaAtl">
      <label for="VidaTemp">Vida Temporaria</label>
      <input type="number" name="VidaTemp" id="VidaTemp">
    </div>

    <div>
      <p>pontos de mana</p>
      <input type="number" name="ManaMax" id="ManaMax">
      <label for="ManaAtl">Mana Atual</label>
      <input type="number" name="ManaAtl" id="ManaAtl">
      <label for="ManaTemp">Mana Temporaria</label>
      <input type="number" name="ManaTemp" id="ManaTemp">
    </div>
    <CharacterExpertises/>
    
  </main>
</template>

<style scoped>
.logo.vite:hover {
  filter: drop-shadow(0 0 2em #747bff);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #249b73);
}

</style>
<style>

:root {
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;

  color: #0f0f0f;
  background-color: #070606;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
}

.container {
  margin: 0;
  padding-top: 10vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: 0.75s;
}

.logo.tauri:hover {
  filter: drop-shadow(0 0 2em #24c8db);
}

.row {
  display: flex;
  justify-content: center;
}

a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}

a:hover {
  color: #535bf2;
}

h1 {
  text-align: center;
}

input,
button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  color: #0f0f0f;
  background-color: #ffffff;
  transition: border-color 0.25s;
  box-shadow: 0 2px 2px rgba(0, 0, 0, 0.2);
}

button {
  cursor: pointer;
}

button:hover {
  border-color: #396cd8;
}
button:active {
  border-color: #396cd8;
  background-color: #e8e8e8;
}

input,
button {
  outline: none;
}

#greet-input {
  margin-right: 5px;
}

@media (prefers-color-scheme: dark) {
  :root {
    color: #f6f6f6;
    background-color: #2f2f2f;
  }

  a:hover {
    color: #24c8db;
  }

  input,
  button {
    color: #ffffff;
    background-color: #0f0f0f98;
  }
  button:active {
    background-color: #0f0f0f69;
  }
}

</style>