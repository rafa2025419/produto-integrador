// crud - create read update delete 
// crud - criar ler atualizar apagar 

// 1 - criem os dados do db2.jsonpara salvar as informações do produto integrador de voces. 
// grupo - nomes dos integrantes, nome do grupo, praça selecionada 


const prompt = require("prompt-sync")(); 
const fs = require('fs');

function loadDb() {
    try{
        const raw = fs.readFileSync("./bd2.json", 'utf8'); 
        return JSON.parse(raw); 
    } catch (err) {
        console.error('Erro ao ler bd.json:', err.mensage); 
        return{
             grupos:[]
        };
    }
}


// const loadDb = () => {
//     try {
//         const raw = fs.readFileSync(",/db2.json", "utf8");
//        return JSON.parse(raw)
        
        
//     } catch (error) {
        
//         return{grupos:[]}
        
//     }
// } 

// loadDb(); 


function saveDB(db) {
    try{
        fs.writeFileSync(dbPath, JSON.stringify(db, null, 4), 'utf8');
        return true;
    } catch (erro){
        console.error('Erro ao salvar db.json:', err.mensage);
        return false;
    }
}

db["grupos"][1]["malcon"] = "rafaela";

db["grupos"].push({ "nomes" : "grupo maluco"})

console.log(db["grupos"][1])

saveDB(db);

