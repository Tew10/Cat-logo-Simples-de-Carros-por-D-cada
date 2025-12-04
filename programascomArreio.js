function carros1960(){
	
	console.log('Função 1960');
	
	//CRIANDO O ARRAY COM OS CARROS DE 1960
	let veiculos1960 = ['Fusca','Gordini','Opala', 'Mustang', 'Dodge Charger'];
	
	console.log(veiculos1960);
	
	//RECUPERAR O ELEMENTO PAI
	let selectCarros1960 = document.getElementById('selectCarros');
	
	//PERCORRENDO O ARRAY
	for(let i = 0; i < veiculos1960.length; i++){
		// CRIANDO O ELEMENTO FILHO OPTION
		let opcao1960 = document.createElement('option');
			opcao1960.value = veiculos1960[i];
			opcao1960.textContent = veiculos1960[i];
			
			//ACRESCENTANDO DENTRO DO ELEMENTO PAI QUE É O SELECT O OPTION
			selectCarros1960.appendChild(opcao1960);
	}	
}

function carros1970(){
	
	console.log('Função 1970');
	
	let veiculos1970 = ['Fiat 147', 'Maverick', 'Chevette', 'Karmann-Ghia TC', 'Rolls Royce'];
	
	console.log(veiculos1970);
	
	let selectCarros1970 = document.getElementById('selectCarros');
	
	for(let i = 0; i < veiculos1970.length; i++){
		
		let opcao1970 = document.createElement('option');
		opcao1970.value = veiculos1970[i];
		opcao1970.textContent = veiculos1970[i];
		
		selectCarros1970.appendChild(opcao1970);	
	}
}

function carros1980(){
	
	console.log('Função 1980');
	
	let veiculos1980 = ['Gol GT', 'Diplomata', 'Fiat Uno', 'Del Rey', 'Miura'];
	
	console.log(veiculos1980);
	
	let selectCarros1980 = document.getElementById('selectCarros');
	
	for(let i = 0; i < veiculos1980.length; i++){
		
		let opcao1980 =document.createElement('option');
		opcao1980.value = veiculos1980[i];
		opcao1980.textContent = veiculos1980[i];
		
		selectCarros1980.appendChild(opcao1980);
	}
}

function carros1990(){
	
	console.log('Função 1990');
	
	let veiculos1990 = ['Gol', 'Kadett', 'Ômega', 'Civic', 'Astra'];
	
	console.log(veiculos1990);
	
	let selectCarros1990 = document.getElementById('selectCarros');
	
	for(let i = 0; i < veiculos1990.length;i++){
		
		let opcao1990 = document.createElement('option');
		opcao1990.value = veiculos1990[i];
		opcao1990.textContent = veiculos1990[i];
		
		selectCarros1990.appendChild(opcao1990);
	}
}

function carros2000(){
	
	console.log('Função 2000');
	
	let veiculos2000 = ['Fox', 'Strada', 'Celta','Corsa', 'Dobló'];
	
	console.log(veiculos2000);
	
	let selectCarros2000 = document.getElementById('selectCarros');
	
	for(let i = 0; i < veiculos2000.length; i++){
		
		let opcao2000 = document.createElement('option');
		opcao2000.value = veiculos2000[i];
		opcao2000.textContent = veiculos2000[i];
		
		selectCarros2000.appendChild(opcao2000);	
	}
}

function carros2010(){
	
	console.log('Função 2010');
	
	let veiculos2010 = ['Audi A5','BMW X1','Siena','Citroen C3', 'Cadenza'];
	
	console.log(veiculos2010);
	
	let selectCarros2010 = document.getElementById('selectCarros');
	
	for(let i = 0; i < veiculos2010.length; i++){
		
		let opcao2010 = document.createElement('option');
		opcao2010.value = veiculos2010[i];
		opcao2010.textContent = veiculos2010[i];
		
		selectCarros2010.appendChild(opcao2010);		
	}
}

function testandoMatriz(){
	
	console.log('Função que testa a matriz');
	
	let paises =[
		
		['Brasil','Estados Unidos','Jamaica','Japão'],
		['Colombia','Chile','Mexico', 'Bolivia']	
	];
	
	for(let i = 0; i < paises.length;i++){
		
		for(let j = 0; j < paises[0].length;j++){
			
			console.log(paises[i][j]);
		}
	
	}
}
