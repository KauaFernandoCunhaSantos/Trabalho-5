const alunos = [
  { nome: "João",  nota: 5.5 },
  { nome: "Maria", nota: 6.8 },
  { nome: "Pedro", nota: 7.2 },
  { nome: "Ana",   nota: 9.0 }
];

let alunoNotaAlta = (array) => array.find((valor)=>valor.nota>=7)
console.log(alunoNotaAlta(alunos))