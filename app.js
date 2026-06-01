/********************************************
 * Objetivo: Projeto 
 * Autor: Matheus Gabriel Perez dos Santos
 ********************************************/

const knex = require('knex')
const db_drivez = require("./database/db")

// =======================
//         -MODEL-
// =======================


const getSelectAllDoce = async function () {
    try {
        const result = await db_drivez('tbl_doce').orderBy('id_doce');

        return result.length ? result : false;

    } catch (error) {
        console.log('Erro no banco:', error)
        return false;
    }
}

//Retornar avaliação pelo ID
const getSelectByIdDoce = async function (id) {
    try {
        const result = await db_drivez('tbl_doce')
            .where('id_doce', id)
            .first();

        return result.length ? result: false ;

    } catch (error) {
        return false;
    }
}      

// Inserir nova avaliação
const setInsertDoce = async function (doce) {
    try {

        const result = await db_drivez('tbl_doce').insert({
            id_doce: doce.id_doce,
            nome: doce.nome,
            sabores: doce.sabores,
            recheio: doce.recheio,
            cobertura: doce.cobertura,
            peso: doce.peso,
            massa: doce.massa,
            porcoes: doce.porcoes
        });

        return result.length ? result : false;
        
    } catch (error) {
        return false;
    
    }
}


// Atualizar avaliação
const setUpdateDoce = async function (doce) {
    try {

        const result = await db_drivez('tbl_doce')
            .where('id_doce', doce.id_doce)
            .update({
                id_doce: doce.id_doce,
                nome: doce.nome,
                sabores: doce.sabores,
                recheio: doce.recheio,
                cobertura: doce.cobertura,
                peso: doce.peso,
                massa: doce.massa,
                porcoes: doce.porcoes
            });

        return result.length ? result : false;

    } catch (error) {
        return false;
    }
}

// Deletar avaliação
const setDeleteDoce = async function (id) {
    try {
        const result = await db_drivez('tbl_doce')
            .where('id_doce', id)
            .del();

        return result.length ? result : false;

    } catch (error) {
        return false;
    }
}





// =======================
//      -CONTROLLER-
// =======================

// * Objetivo: Arquivo da Controller basico
// * Data: 31/05/2026


//Import dos arquivos de controle de mensagens
const MESSAGE = require ('./messagem')
const { response } = require('express');

//GET - Retorna todas as doce Cadastrados
const listarDoces = async () => {

    try {
        let result = await getSelectAllDoce();

        if (result) {

            if (result.length > 0) {
                
                let result = result.length;
                MESSAGE.HEADER.status = MESSAGE.status;
                MESSAGE.HEADER.status_code = MESSAGE.status_code;
                MESSAGE.HEADER.response = result;

                return MESSAGE.HEADER;
            } else {
                console.log('Error Not Found')
                return false;
            }
        } else {
            console.log('Error Internal Server')
            return false;
        }
    } catch (error) {
        console.log('Error Internal Controller')
        return false;
    }
};

//GET - Retorno de um doce especifico filtrado pelo ID pertencente
const buscarDoceId = async (id) => {

    try {

        if (id != '' && id != null && id != undefined && !isNaN(id) && id > 0) {

            let idInt = parseInt(id);

            let result = await getSelectByIdDoce(idInt);

            if (result) {

                MESSAGE.HEADER.status = MESSAGE.status;
                MESSAGE.HEADER.status_code = MESSAGE.status_code;
                MESSAGE.HEADER.response = result;
                return MESSAGE.HEADER;
            } else {
                return false;
                console.log('Error not found ')
            }
        } else {
            return false;
            console.log('Error Id')
        }
    } catch (error) {
        return false;
        console.log('Error Server controller')

    }
};

//POST - Adiciona um novo doce na tabela
const inserirDoce = async (doce, contentType) => {

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON') {


                    //chama a função do DAO para inserir um novo prestador
                    let result = await setInsertDoce(doce)

                    if (result) {

                        //chama a função para receber o ID gerado do BD
                        let lastIdDoce = await getSelectByIdDoce()

                        if (lastIdDoce) {
                           
                            doce.id_doce = lastIdDoce
                            MESSAGE.HEADER.status = MESSAGE.status
                            MESSAGE.HEADER.status_code = MESSAGE.status_code
                            MESSAGE.HEADER.response = result

                            return MESSAGE.HEADER //201
                        }
                    } else {
                        return false
                        console.log('Error Internal server model')
                    }
                
            } else {
            return contentType
            console.log('Error content type') //415
        }
    } catch (error) {
        console.log(error)
        return false
        console.log('Error internal server controller') //500
    }
};

//UPDATE - Atualiza um Avaliacao existente
const atualizarDoce = async (doce, id, contentType) => {

    try {
        if (String(contentType).toUpperCase() == 'APPLICATION/JSON') {
        
                let validarID = await buscarDoceId(id);

                if (validarID.status_code == 200) {

                    doce.id_doce = parseInt(id);

                    let result = await setUpdateDoce(doce);

                    if (result) {

                        MESSAGE.HEADER.status = MESSAGE.SUCESS_UPDATE_ITEM.status;
                        MESSAGE.HEADER.status_code = MESSAGE.SUCESS_UPDATE_ITEM.status_code;
                        MESSAGE.HEADER.response = result;

                        return MESSAGE.HEADER;
                    } else {
                        return false;
                        console.log('Error internal Server Model')
                    }
                } else {
                    return validarID;
                }
            } else {
            return contentType
            console.log('Error content type')
        }
    } catch (error) {
        return false
        console.log('Error internal server controller') //500
    }
};

//DELETE - Deleta uma Avaliacao existente
const deletarDoce = async (id) => {
    
    let validarID = await buscarDoceId(id);

    if (validarID.status_code == 200) {

        let result = await setDeleteDoce(id);

        if (result) {
            MESSAGE.HEADER.status = MESSAGE.status;
            MESSAGE.HEADER.status_code = MESSAGE.status_code;
            return MESSAGE.HEADER;
        } else {
            return false;
            console.log('Error internal Server Model')
        }
    } else {
        return validarID;
    }
};

module.exports = {
    
};


// =======================
//      -APP-
// =======================

app.get('/v1/doceria/doce', cors(), async (request, response) => {
    let doce = await listarDoces();

    response.status(doce.status_code);
    response.json(doce);
});

//EndPoint que retorna um doce filtrando pelo ID
app.get('/v1/doceria/doce/:id', cors(), async (request, response) => {
    let id = request.params.id;

    let doce = await buscarDoceId(id);

    response.status(doce.status_code);
    response.json(doce);
});

// POST - Cria recursos novos
app.post('/v1/doceria/doce', cors(), bodyParserJSON, async function (request, response){
    // Recebe o objeto JSON pelo body da requisição
    let dadosBody = request.body

    // Recebe o content type da requisição
    let contentType = request.headers['content-type']

    // Chama a função da controller para inserir o doce, enviamos os dados do body e o content-type 
    let doce = await inserirDoce(dadosBody, contentType)

    response.status(doce.status_code)
    response.json(doce)
});

// PUT - update modifica um recurso já existente 
app.put('/v1/doceria/doce/:id', cors(),bodyParserJSON, async function (request, response) {
    //Recebe os dados do body
    let dadosBody = request.body

    //Recebe o id do doce encaminhado pela URL 
    let id_doce = request.params.id

    //Recebe o content-type da requisição
    let contentType = request.headers['content-type']

    //
    let doce = await atualizarDoce(dadosBody, id_doce, contentType)

    response.status(doce.status_code)
    response.json(doce)
});

app.delete('/v1/doceria/doce/:id', cors(), async function (request, response) {

    let id_doce = request.params.id

    let doce = await deletarDoce(id_doce)

    response.status(doce.status_code)
    response.json(doce)
    
});


module.exports = {
    getSelectAllDoce,
    getSelectByIdDoce,
    setInsertDoce,
    setUpdateDoce,
    setDeleteDoce,
    //
    listarDoces,
    buscarDoceId,
    inserirDoce,
    atualizarDoce,
    deletarDoce
};