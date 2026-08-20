const alunos = [
  { nome: "João",  nota: 6.5 },
  { nome: "Maria", nota: 8.0 },
  { nome: "Ana",   nota: 9.5 },
  { nome: "Pedro", nota: 5.0 }
]
console.log(alunos.filter((alunos)=>alunos.nota>=7).map((aluno)=>aluno.nome).sort().join(", "))