function comprarProdutos(){
    let quantidade;
    let nomeProduto;
    let precoProduto;


    let pedido = document.querySelector("input[name='produto']:checked");

    if (!pedido){
        alert('Selecione um produto!');
        return;
    }
    
    quantidade = parseInt(prompt("Digite a quantidade:"));
    if (!quantidade || quantidade<=0){
        alert('Quantidade inválida, digite a quantidade!')
        return;
       }


    switch (pedido.value) {
        case "101":
            nomeProduto = 'Cachorro quente';
            precoProduto = 8.50;
            break;
        
        case "102":
            nomeProduto = 'Bauru Simples';
            precoProduto = 8.50;
            break;

        case "103":
            nomeProduto = 'Bauru com ovo';
            precoProduto = 7.50;
            break;

        case "104":
            nomeProduto = 'X-burguer';
            precoProduto = 13.00;
            break;

        case "105":
            nomeProduto = 'Refrigerante';
            precoProduto = 4.50;
            break;

        default:
            alert('Código inválido!');
            break;
    }


    let totalCompra = quantidade * precoProduto;

    alert(`Produto: ${nomeProduto} \n Quantidade: ${quantidade} \n Preço Unitário: ${precoProduto.toFixed(2)} \n Total: ${totalCompra.toFixed(2)}`)
}