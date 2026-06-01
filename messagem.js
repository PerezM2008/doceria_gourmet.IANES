

const dataAtual = new Date();

const HEADER = {
    status: '',
    status_code: '',
    developers: ['Matheus Perez'],
    api_description: 'API gerenciadora do projeto da doceria IANES',
    version: '1.0.6.26',
    request_date: dataAtual.toLocaleDateString(), // Pega a data atualizada
    response: {}
};

module.exports={
    HEADER
}