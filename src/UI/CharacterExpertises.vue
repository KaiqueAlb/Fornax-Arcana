<script lang="ts">
import Atributo from '../Model/Atributo'

class Pericia{
    nome:string
    atributoChave: Atributo
    valor:number = 0
    eTreinado:boolean = false
    constructor(nome: string, atributoChave: Atributo){
        this.nome = nome
        this.atributoChave = atributoChave
    }

    public bonusTreino(nivel:number):number{
        if(this.eTreinado){
            if(nivel<=6){
                return 2

            }else if(nivel>=7 && nivel <= 14){
                return 4

            }else {return 6}
        }
        return 0
    }

    public setETreinado(check: boolean){
        this.eTreinado = check
    }
}
let teste = new Pericia("Atletismo", new Atributo("Força", 3))
teste.setETreinado(true)
console.log(teste.bonusTreino(15))

export default{
    name:"CharacterExpertises",
    props:{
        atributos: Array<Atributo>,
        nivel:Number
    }
}
</script>
<template>
    <h1>Só pra dizer que nois fez alguma coisa tamo aqui</h1>
</template>