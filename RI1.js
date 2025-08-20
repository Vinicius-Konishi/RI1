const personagem = {
    nome: 'Steve Rogers',
    codinome: 'Capitão America',
    armaPrincipal: "escudo americano",
    armaSecundaria: 'Supersoro',
    velocidade: 85,
    forca: 75,
    resistencia: 80,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const personagem2 = {
    nome: 'Thor',
    codinome: 'Deus do trovão',
    armaPrincipal: "mjolnir",
    armaSecundaria: 'Storm Breaker',
    velocidade: 70,
    forca: 85,
    resistencia: 85,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const personagem3 = {
    nome: 'Natasha',
    codinome: 'Viuva negra',
    armaPrincipal: "Sniper",
    armaSecundaria: 'Cassetete',
    velocidade: 70,
    forca: 65,
    resistencia: 60,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const personagem4 = {
    nome: 'Tony Stark',
    codinome: 'Homem de ferro',
    armaPrincipal: "Armadura",
    armaSecundaria: 'Dinheiro',
    velocidade: 80,
    forca: 80,
    resistencia: 80,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const personagem5 = {
    nome: 'Thanos',
    codinome: '',
    armaPrincipal: "Joias do infinito",
    armaSecundaria: 'Soco',
    velocidade: 65,
    forca: 85,
    resistencia: 90,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const personagem6 = {
    nome: 'Sergei Nikolaievich Kravinoff',
    codinome: 'Kraven, O Caçador',
    armaPrincipal: "Faca",
    armaSecundaria: 'Lança',
    velocidade: 80,
    forca: 65,
    resistencia: 70,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const personagem7 = {
    nome: 'Jhonny Blaze',
    codinome: 'Motoqueiro Fantasma',
    armaPrincipal: "Moto Muito Louca",
    armaSecundaria: 'Corrente de Fogo',
    velocidade: 100,
    forca: 80,
    resistencia: 90,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const personagem8 = {
    nome: 'Raven Darkhölme',
    codinome: 'Mistíca',
    armaPrincipal: "Pistola de Energia",
    armaSecundaria: 'Soco',
    velocidade: 65,
    forca: 75,
    resistencia: 60,
    descricao: function(){
        return 'nome do personagem: ' +this.nome + "\n"
        +"Codinome do personagem: " +this.codinome + "\n"
        +'arma principal: ' +this.armaPrincipal + "\n"
        +"arma secundaria: "+this.armaSecundaria+ "\n"
        +"nivel de força: "+this.forca+ "\n"
        +"nivel de velocidade: " +this.velocidade+ "\n"
        +"nivel de resistencia: "+this.resistencia
    }
}
const estrutura = new Array(personagem,personagem2,personagem3,personagem4,personagem5,personagem6,personagem7,personagem8)
 
function calcularMedia(personagem) {
    return (personagem.forca + personagem.velocidade + personagem.resistencia) / 3;
}
 
function compararPersonagensPorMedia(personagens) {
    for (let i = 0; i < personagens.length; i++) {
        for (let j = i + 1; j < personagens.length; j++) {
            let p1 = personagens[i];
            let p2 = personagens[j];
            let mediaP1 = calcularMedia(p1);
            let mediaP2 = calcularMedia(p2);
            console.log(`\n${p1.descricao()} \n VS \n${p2.descricao()}:`);
            console.log(`\n${p1.nome}: Média dos atributos = ${mediaP1}`);
            console.log(`${p2.nome}: Média dos atributos = ${mediaP2}`);
            if (mediaP1 > mediaP2) {
                console.log(`\n${p1.nome} vence`);
            } else if (mediaP1 < mediaP2) {
                console.log(`\n${p2.nome} vence`);
            } else {
                console.log(`\nEmpate`);
            }
            console.log("--------------------------------------");
        }
    }
}
 
compararPersonagensPorMedia(estrutura);