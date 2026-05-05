class Atributo{
  nome: string
  valor: number

  constructor(nome: string, valor:number){
    this.nome = nome
    this.valor = valor
  }

  public getNome():string{
    return this.nome
  }

  public getValor():number{
    return this.valor
  }

  public setValor(value:number):void{
    this.valor = value
  }
}

export default Atributo