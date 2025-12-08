const prompt = require("prompt-sync")(); 
const fs = require('fs');
const path = require('path');


// while (true) {
//     const escolha = prompt(`
//  0: Sair 

//  escolha uma opção do menu 
//         ` ); 

//         if (escolha == "0") {
//             break; 
//         }else{
//             continue; 
//         }
// }

// function loadDb() {
//     try{
//         const raw = fs.readFileSync("./bd.json", 'utf8'); 
//         return JSON.parse(raw); 
//     } catch (err) {
//         console.error('Erro ao ler bd.json:', err.mensage); 
//         return{
//             nome_praça: '',
//             pontos_bicicleta: [], 
//             usuarios: [],
//             corridas: []

//         };
//     }
// }


function saveDB(db) {
    try{
        fs.writeFileSync(dbPath, JSON.stringify(db, null, 4), 'utf8');
        return true;
    } catch (err){
        console.error('Erro ao salvar db.json:', err.mensage);
        return false;
    }
}

db["usuaios"][1]["isabela"] = "rafaela";

db["usuarios"].push({"id" : 3, "nome" : " marcos"})

console.log(db["usuarios"][1])
saveDB(db)



// db["pontos_biciclet"][0]["bicicletas"]["tipo"]["eletricidade"] = "manual";


// db["pontos_bicicleta"][1]["bicicletas"].push({"id" : 9,"tipo" : "vapor", "valor" : 1000.0})

// db["usuarios"].push({"id" : 3, "nome" : "Roberto"});

// db["corridas"].push({ 
    
//     "id_usuario" : 3, 
//     "id_bicicleta" : 1, 
//     "id_ponto_partida" : 1, 
//     "id_ponto_chegada" : 1, 
//     "inicio" : "25/11/2025 33:35:00" , 
//     "duração" : "00:07:21" 
// })

saveDB(db);




// function getNextId(name){
//     const db = loadDB();

//     const values = db.name || [];

//     let maxId = 0; 
    
//     for ( let i = 0; i < usuarios.length; i++) {
//         const u = usuarios[i];

//     if(typeof u.id === 'number' && u.di > maxId) {
//         maxId = u.id;
//     }
//   }
//   const newId = maxId !== 0 ? maxId + 1 : 1; 
 
// }


// // let db = loadDb();

// // console.log(db["usuarios"][0]["nome"]);

// // console.log(db["corridas"][4]["inicio"]);

// // console.log(db["pontos_bicicleta"][1]["bicicletas"]);

// // console.log(db["pontos_bicicleta"][2]["bicicletas"][3]["id"])